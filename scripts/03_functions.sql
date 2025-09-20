-- Utility functions for Klugling Education Platform

-- Function to handle new user registration
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.email),
    COALESCE(NEW.raw_user_meta_data->>'role', 'student')::user_role
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user registration
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update student coins and level
CREATE OR REPLACE FUNCTION public.update_student_progress(
  student_uuid UUID,
  coins_to_add INTEGER,
  exercise_completed BOOLEAN DEFAULT true
)
RETURNS VOID AS $$
DECLARE
  current_coins INTEGER;
  current_level INTEGER;
  new_level INTEGER;
BEGIN
  -- Get current stats
  SELECT coins, level INTO current_coins, current_level
  FROM public.profiles
  WHERE id = student_uuid;
  
  -- Calculate new level (every 100 coins = 1 level)
  new_level := GREATEST(1, (current_coins + coins_to_add) / 100 + 1);
  
  -- Update profile
  UPDATE public.profiles
  SET 
    coins = coins + coins_to_add,
    level = new_level,
    total_exercises_completed = CASE 
      WHEN exercise_completed THEN total_exercises_completed + 1 
      ELSE total_exercises_completed 
    END,
    updated_at = NOW()
  WHERE id = student_uuid;
  
  -- Add level up achievement if level increased
  IF new_level > current_level THEN
    INSERT INTO public.achievements (student_id, type, title, description, icon)
    VALUES (
      student_uuid,
      'level_up',
      'Level Up!',
      'Reached level ' || new_level,
      '🎉'
    );
  END IF;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get leaderboard
CREATE OR REPLACE FUNCTION public.get_class_leaderboard(class_uuid UUID)
RETURNS TABLE (
  student_id UUID,
  full_name TEXT,
  coins INTEGER,
  level INTEGER,
  total_exercises_completed INTEGER,
  rank INTEGER
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.id,
    p.full_name,
    p.coins,
    p.level,
    p.total_exercises_completed,
    ROW_NUMBER() OVER (ORDER BY p.coins DESC, p.total_exercises_completed DESC)::INTEGER as rank
  FROM public.profiles p
  WHERE p.class_id = class_uuid AND p.role = 'student'
  ORDER BY p.coins DESC, p.total_exercises_completed DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
