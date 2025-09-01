import { useState, useEffect } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'
import { Note, Category, CreateNoteRequest, UpdateNoteRequest } from '@/types'
import { notesApi } from '@/lib/api'
import { cn } from '@/lib/utils'

interface NoteModalProps {
  isOpen: boolean
  onClose: () => void
  note?: Note | null
  categories: Category[]
}

const categoryColors: Record<string, string> = {
  'red': 'bg-red-500 text-white',
  'blue': 'bg-blue-500 text-white',
  'green': 'bg-green-500 text-white',
  'yellow': 'bg-yellow-500 text-black',
  'purple': 'bg-purple-500 text-white',
  'pink': 'bg-pink-500 text-white',
  'indigo': 'bg-indigo-500 text-white',
  'gray': 'bg-gray-500 text-white',
}

export default function NoteModal({ isOpen, onClose, note, categories }: NoteModalProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([])
  
  const queryClient = useQueryClient()
  const isEdit = !!note

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      setContent(note.content)
      setSelectedCategoryIds(note.categories.map(c => c.id))
    } else {
      setTitle('')
      setContent('')
      setSelectedCategoryIds([])
    }
  }, [note])

  const createMutation = useMutation({
    mutationFn: (data: CreateNoteRequest) => notesApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] })
      onClose()
    }
  })

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string, data: UpdateNoteRequest }) => 
      notesApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] })
      onClose()
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const noteData = {
      title,
      content,
      categoryIds: selectedCategoryIds
    }

    if (isEdit && note) {
      updateMutation.mutate({ id: note.id, data: noteData })
    } else {
      createMutation.mutate(noteData)
    }
  }

  const toggleCategory = (categoryId: string) => {
    setSelectedCategoryIds(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const isPending = createMutation.isPending || updateMutation.isPending

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? 'Edit Note' : 'Create New Note'}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="flex flex-col flex-1">
          <div className="space-y-4 flex-1">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter note title..."
                required
              />
            </div>
            
            <div className="flex-1 flex flex-col">
              <Label htmlFor="content">Content</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your note content here..."
                className="min-h-[200px] resize-none flex-1"
                required
              />
            </div>
            
            <div>
              <Label>Categories</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {categories.map((category) => (
                  <Badge
                    key={category.id}
                    variant="outline"
                    className={cn(
                      "cursor-pointer transition-all",
                      selectedCategoryIds.includes(category.id) && categoryColors[category.color]
                    )}
                    onClick={() => toggleCategory(category.id)}
                  >
                    <div 
                      className={cn(
                        "w-2 h-2 rounded-full mr-2",
                        categoryColors[category.color]?.split(' ')[0] || 'bg-gray-500'
                      )}
                    />
                    {category.name}
                    {selectedCategoryIds.includes(category.id) && (
                      <X className="h-3 w-3 ml-1" />
                    )}
                  </Badge>
                ))}
              </div>
              {categories.length === 0 && (
                <p className="text-sm text-muted-foreground mt-2">
                  No categories available
                </p>
              )}
            </div>
          </div>
          
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Saving...' : isEdit ? 'Update Note' : 'Create Note'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}