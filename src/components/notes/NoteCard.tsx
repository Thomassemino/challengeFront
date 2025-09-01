import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Edit3, Archive, ArchiveRestore, Trash2, MoreHorizontal } from 'lucide-react'
import { Note } from '@/types'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface NoteCardProps {
  note: Note
  onEdit: (note: Note) => void
  onArchive: (noteId: string) => void
  onDelete: (noteId: string) => void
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

export default function NoteCard({ note, onEdit, onArchive, onDelete }: NoteCardProps) {
  const [showActions, setShowActions] = useState(false)

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const truncateContent = (content: string, maxLength: number = 150) => {
    if (content.length <= maxLength) return content
    return content.substring(0, maxLength) + '...'
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
    >
      <Card 
        className={cn(
          "group cursor-pointer transition-all duration-200 hover:shadow-md",
          note.isArchived && "opacity-75"
        )}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <CardTitle className="text-lg font-semibold line-clamp-2 flex-1">
              {note.title}
            </CardTitle>
            <div 
              className={cn(
                "flex space-x-1 opacity-0 transition-opacity duration-200",
                showActions && "opacity-100"
              )}
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onEdit(note)
                }}
                className="h-8 w-8 p-0"
              >
                <Edit3 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onArchive(note.id)
                }}
                className="h-8 w-8 p-0"
              >
                {note.isArchived ? (
                  <ArchiveRestore className="h-4 w-4" />
                ) : (
                  <Archive className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(note.id)
                }}
                className="h-8 w-8 p-0 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground whitespace-pre-wrap">
            {truncateContent(note.content)}
          </p>
          
          {note.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {note.categories.map((category) => (
                <Badge
                  key={category.id}
                  className={cn(
                    "text-xs",
                    categoryColors[category.color] || 'bg-gray-500 text-white'
                  )}
                >
                  {category.name}
                </Badge>
              ))}
            </div>
          )}
          
          <div className="text-xs text-muted-foreground">
            {formatDate(note.updatedAt)}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}