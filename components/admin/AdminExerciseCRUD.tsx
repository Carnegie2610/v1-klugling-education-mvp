"use client"

import { useEffect, useMemo, useState } from "react"
import type { Exercise } from "@/types"
import { getFromLocalStorage, saveToLocalStorage } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ExerciseCard } from "@/components/ExerciseCard"
import { Pencil, Trash2, Eye, Save, X } from "lucide-react"

type SubjectKey = "math" | "german" | "english" | string

interface AdminExerciseCRUDProps {
  subject?: SubjectKey
  classLevel?: number
}

export default function AdminExerciseCRUD({ subject, classLevel }: AdminExerciseCRUDProps) {
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [previewId, setPreviewId] = useState<string | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [sessionMessage, setSessionMessage] = useState<string>("")

  // New exercise form state
  const [newEx, setNewEx] = useState<Partial<Exercise>>({
    subject: subject || "math",
    class: classLevel || 1,
    chapter: "Chapter 1",
    topic: "General",
    type: "multiple_choice",
    question: "",
    options: [],
    correctAnswer: 0,
    hint: "",
    difficulty: 1,
    coinReward: 5,
  })

  useEffect(() => {
    const all = (getFromLocalStorage("exercises") || []) as Exercise[]
    const filtered = all.filter((e) => (subject ? e.subject === subject : true))
    setExercises(filtered)
  }, [subject])

  const saveAll = (updated: Exercise[]) => {
    // Merge back into global storage keeping other subjects intact
    const all = (getFromLocalStorage("exercises") || []) as Exercise[]
    const remaining = all.filter((e) => (subject ? e.subject !== subject : false))
    const merged = subject ? [...remaining, ...updated] : updated
    saveToLocalStorage("exercises", merged)
    setExercises(updated)
  }

  const addExercise = () => {
    if (!newEx.question || !newEx.subject || newEx.class == null) return
    const id = `ex_${Date.now()}`
    const options = Array.isArray(newEx.options)
      ? newEx.options
      : String(newEx.options || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
    const created: Exercise = {
      id,
      subject: String(newEx.subject),
      class: Number(newEx.class),
      chapter: String(newEx.chapter || "Chapter 1"),
      topic: String(newEx.topic || "General"),
      type: (newEx.type as Exercise["type"]) || "multiple_choice",
      question: String(newEx.question),
      options,
      correctAnswer: (newEx.correctAnswer as any) ?? 0,
      hint: String(newEx.hint || ""),
      difficulty: (newEx.difficulty as 1 | 2 | 3) || 1,
      coinReward: Number(newEx.coinReward || 5),
      attempts: 0,
    }
    const updated = [created, ...exercises]
    saveAll(updated)
    setSessionMessage("Übung hinzugefügt")
    setNewEx({ ...newEx, question: "", options: [], correctAnswer: 0, hint: "" })
    setTimeout(() => setSessionMessage(""), 1500)
  }

  const startEdit = (id: string) => setEditingId(id)
  const cancelEdit = () => setEditingId(null)

  const updateExerciseField = (id: string, field: keyof Exercise, value: any) => {
    setExercises((prev) => prev.map((e) => (e.id === id ? { ...e, [field]: value } : e)))
  }

  const saveEdit = (id: string) => {
    const updated = exercises.slice()
    saveAll(updated)
    setEditingId(null)
    setSessionMessage("Änderungen gespeichert")
    setTimeout(() => setSessionMessage(""), 1500)
  }

  const removeExercise = (id: string) => {
    if (!confirm("Diese Übung wirklich löschen?")) return
    const updated = exercises.filter((e) => e.id !== id)
    saveAll(updated)
  }

  const previewExercise = (id: string) => {
    setPreviewId(previewId === id ? null : id)
  }

  const optionsToString = (options?: string[]) => (options && options.length ? options.join(", ") : "")

  return (
    <div className="space-y-6">
      {/* Add new exercise */}
      <Card>
        <CardHeader>
          <CardTitle>Neue Übung hinzufügen</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-sm text-slate-600">Fach</label>
              <Select
                value={String(newEx.subject)}
                onValueChange={(v) => setNewEx((s) => ({ ...s, subject: v }))}
              >
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="math">Mathe</SelectItem>
                  <SelectItem value="german">Deutsch</SelectItem>
                  <SelectItem value="english">Englisch</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-slate-600">Klasse</label>
              <Input
                type="number"
                value={Number(newEx.class) || 1}
                onChange={(e) => setNewEx((s) => ({ ...s, class: Number(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">Typ</label>
              <Select value={String(newEx.type)} onValueChange={(v) => setNewEx((s) => ({ ...s, type: v as any }))}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="multiple_choice">Multiple Choice</SelectItem>
                  <SelectItem value="yes_no">Ja/Nein</SelectItem>
                  <SelectItem value="text_input">Text</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="text-sm text-slate-600">Kapitel</label>
              <Input value={newEx.chapter || ""} onChange={(e) => setNewEx((s) => ({ ...s, chapter: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm text-slate-600">Thema</label>
              <Input value={newEx.topic || ""} onChange={(e) => setNewEx((s) => ({ ...s, topic: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-slate-600">Schwierigkeit (1-3)</label>
                <Input
                  type="number"
                  min={1}
                  max={3}
                  value={Number(newEx.difficulty) || 1}
                  onChange={(e) => setNewEx((s) => ({ ...s, difficulty: Number(e.target.value) as 1 | 2 | 3 }))}
                />
              </div>
              <div>
                <label className="text-sm text-slate-600">Coins</label>
                <Input
                  type="number"
                  value={Number(newEx.coinReward) || 5}
                  onChange={(e) => setNewEx((s) => ({ ...s, coinReward: Number(e.target.value) }))}
                />
              </div>
            </div>
          </div>
          <div>
            <label className="text-sm text-slate-600">Frage</label>
            <Input value={newEx.question || ""} onChange={(e) => setNewEx((s) => ({ ...s, question: e.target.value }))} />
          </div>
          {newEx.type !== "text_input" && (
            <div>
              <label className="text-sm text-slate-600">Optionen (durch Komma getrennt)</label>
              <Input
                value={optionsToString(newEx.options as string[])}
                onChange={(e) =>
                  setNewEx((s) => ({
                    ...s,
                    options: e.target.value.split(",").map(opt => opt.trim()).filter(opt => opt.length > 0),
                  }))
                }
              />
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-slate-600">Korrekte Antwort</label>
              <Input
                value={String(newEx.correctAnswer ?? "")}
                onChange={(e) => setNewEx((s) => ({ ...s, correctAnswer: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm text-slate-600">Tipp</label>
              <Input value={newEx.hint || ""} onChange={(e) => setNewEx((s) => ({ ...s, hint: e.target.value }))} />
            </div>
          </div>
          <div className="flex justify-end">
            <Button onClick={addExercise}>Hinzufügen</Button>
          </div>
          {sessionMessage && <div className="text-sm text-green-700">{sessionMessage}</div>}
        </CardContent>
      </Card>

      {/* Existing exercises */}
      <Card>
        <CardHeader>
          <CardTitle>Übungen verwalten</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {exercises.length === 0 ? (
            <div className="text-center text-slate-500 py-8">Keine Übungen vorhanden.</div>
          ) : (
            exercises.map((ex) => {
              const editing = editingId === ex.id
              return (
                <div key={ex.id} className="p-4 border rounded-lg">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline">{ex.subject}</Badge>
                        <Badge variant="outline">Klasse {ex.class}</Badge>
                        {ex.chapter && <Badge variant="outline">{ex.chapter}</Badge>}
                        {ex.topic && <Badge variant="outline">{ex.topic}</Badge>}
                        <Badge>{ex.type}</Badge>
                        <Badge variant="secondary">{ex.coinReward} Coins</Badge>
                        <Badge variant="secondary">Schw. {ex.difficulty}/3</Badge>
                      </div>

                      {/* Editable fields */}
                      {editing ? (
                        <div className="space-y-2">
                          <Input value={ex.question} onChange={(e) => updateExerciseField(ex.id, "question", e.target.value)} />
                          {ex.type !== "text_input" && (
                            <Input
                              value={optionsToString(ex.options)}
                              onChange={(e) => updateExerciseField(ex.id, "options", e.target.value.split(",").map((s) => s.trim()))}
                            />
                          )}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                            <Input
                              value={String(ex.correctAnswer)}
                              onChange={(e) => updateExerciseField(ex.id, "correctAnswer", e.target.value)}
                            />
                            <Input value={ex.hint} onChange={(e) => updateExerciseField(ex.id, "hint", e.target.value)} />
                            <Input
                              type="number"
                              value={ex.coinReward}
                              onChange={(e) => updateExerciseField(ex.id, "coinReward", Number(e.target.value))}
                            />
                          </div>
                        </div>
                      ) : (
                        <div>
                          <p className="font-medium text-slate-900">{ex.question}</p>
                          {ex.options && ex.options.length > 0 && (
                            <p className="text-sm text-slate-600">Optionen: {ex.options.join(", ")}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2 whitespace-nowrap">
                      {editing ? (
                        <>
                          <Button size="sm" onClick={() => saveEdit(ex.id)} className="inline-flex items-center gap-1">
                            <Save className="h-4 w-4" /> Speichern
                          </Button>
                          <Button size="sm" variant="outline" onClick={cancelEdit} className="inline-flex items-center gap-1">
                            <X className="h-4 w-4" /> Abbrechen
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button size="sm" variant="outline" onClick={() => startEdit(ex.id)} className="inline-flex items-center gap-1">
                            <Pencil className="h-4 w-4" /> Bearbeiten
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => previewExercise(ex.id)} className="inline-flex items-center gap-1">
                            <Eye className="h-4 w-4" /> Vorschau
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => removeExercise(ex.id)} className="inline-flex items-center gap-1 text-red-600">
                            <Trash2 className="h-4 w-4" /> Löschen
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Preview */}
                  {previewId === ex.id && (
                    <div className="mt-4">
                      <ExerciseCard
                        exercise={ex}
                        onAnswer={() => {}}
                        showFeedback={false}
                        isCorrect={false}
                      />
                    </div>
                  )}
                </div>
              )
            })
          )}
        </CardContent>
      </Card>
    </div>
  )
}


