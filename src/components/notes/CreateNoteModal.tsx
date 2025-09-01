import { useState } from 'react'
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
import { Category, CreateNoteRequest } from '@/types'
import { notesApi } from '@/lib/api'
import { cn } from '@/lib/utils'

interface CreateNoteModalProps {
  isOpen: boolean
  onClose: () => void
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

export default function CreateNoteModal({ isOpen, onClose, categories }: CreateNoteModalProps) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([])
  
  const queryClient = useQueryClient()

  const createMutation = useMutation({
    mutationFn: notesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] })
      resetForm()
      onClose()
    },
    onError: (error) => {
      console.error('Error creating note:', error)
    }
  })

  const resetForm = () => {
    setTitle('')
    setContent('')
    setSelectedCategoryIds([])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!title.trim() || !content.trim()) {
      alert('Por favor completa título y contenido')
      return
    }

    const noteData: CreateNoteRequest = {
      title: title.trim(),
      content: content.trim(),
      categoryIds: selectedCategoryIds
    }

    createMutation.mutate(noteData)
  }

  const toggleCategory = (categoryId: string) => {
    setSelectedCategoryIds(prev => 
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Crear Nueva Nota</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="flex flex-col flex-1">
          <div className="space-y-4 flex-1">
            <div>
              <Label htmlFor="title">Título *</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Título de la nota..."
                required
              />
            </div>
            
            <div className="flex-1 flex flex-col">
              <Label htmlFor="content">Contenido *</Label>
              <Textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Escribe el contenido de tu nota aquí..."
                className="min-h-[200px] resize-none flex-1"
                required
              />
            </div>
            
            <div>
              <Label>Categorías</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {categories.map((category) => (
                  <Badge
                    key={category.id}
                    variant="outline"
                    className={cn(
                      "cursor-pointer transition-all hover:opacity-80",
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
                  No hay categorías disponibles. <span className="underline cursor-pointer">Crear una nueva</span>
                </p>
              )}
            </div>
          </div>
          
          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancelar
            </Button>
            <Button 
              type="submit" 
              disabled={createMutation.isPending || !title.trim() || !content.trim()}
            >
              {createMutation.isPending ? 'Guardando...' : 'Crear Nota'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}