import { useState, useEffect, useMemo } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Navbar from '@/components/layout/Navbar'
import Sidebar from '@/components/layout/Sidebar'
import NoteCard from '@/components/notes/NoteCard'
import NoteModal from '@/components/notes/NoteModal'
import CreateNoteModal from '@/components/notes/CreateNoteModal'
import { notesApi, categoriesApi } from '@/lib/api'
import { Note } from '@/types'

export default function NotesDashboard() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [showArchived, setShowArchived] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedNote, setSelectedNote] = useState<Note | null>(null)

  const queryClient = useQueryClient()

  const { data: notes = [], isLoading: notesLoading } = useQuery({
    queryKey: ['notes', showArchived],
    queryFn: () => notesApi.getAll(showArchived)
  })

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.getAll
  })


  const deleteMutation = useMutation({
    mutationFn: notesApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] })
    }
  })

  const archiveMutation = useMutation({
    mutationFn: ({ id, isArchived }: { id: string, isArchived: boolean }) => 
      isArchived ? notesApi.archive(id) : notesApi.unarchive(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] })
    }
  })

  const filteredNotes = useMemo(() => {
    let result = notes

    if (selectedCategory) {
      result = result.filter(note => 
        note.categories.some(category => category.id === selectedCategory)
      )
    }

    return result
  }, [notes, selectedCategory])

  const handleEditNote = (note: Note) => {
    setSelectedNote(note)
    setIsNoteModalOpen(true)
  }

  const handleCreateNote = () => {
    setIsCreateModalOpen(true)
  }

  const handleArchiveNote = (noteId: string) => {
    const note = notes.find(n => n.id === noteId)
    if (note) {
      archiveMutation.mutate({ 
        id: noteId, 
        isArchived: !note.archived 
      })
    }
  }

  const handleDeleteNote = (noteId: string) => {
    if (confirm('Are you sure you want to delete this note?')) {
      deleteMutation.mutate(noteId)
    }
  }

  const handleCloseModal = () => {
    setIsNoteModalOpen(false)
    setSelectedNote(null)
  }


  if (notesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      
      <div className="flex">
        <Sidebar
          isOpen={isSidebarOpen}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          showArchived={showArchived}
          setShowArchived={setShowArchived}
        />
        
        {isSidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 lg:hidden z-20"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <main className="flex-1 p-6 lg:ml-0">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {showArchived ? 'Archived Notes' : 'My Notes'}
                {selectedCategory && (
                  <span className="text-lg font-normal text-gray-600 ml-2">
                    – {categories.find(c => c.id === selectedCategory)?.name}
                  </span>
                )}
              </h2>
              <p className="text-gray-600">
                {`${filteredNotes.length} note${filteredNotes.length !== 1 ? 's' : ''} total`}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <AnimatePresence>
                {filteredNotes.map((note) => (
                  <NoteCard
                    key={note.id}
                    note={note}
                    onEdit={handleEditNote}
                    onArchive={handleArchiveNote}
                    onDelete={handleDeleteNote}
                  />
                ))}
              </AnimatePresence>
              
              {filteredNotes.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full flex flex-col items-center justify-center py-12 text-gray-500"
                >
                  <div className="text-6xl mb-4">📝</div>
                  <h3 className="text-lg font-medium mb-2">
                    {selectedCategory
                      ? 'No notes in this category'
                      : showArchived 
                        ? 'No archived notes'
                        : 'No notes yet'
                    }
                  </h3>
                  <p className="text-center mb-4">
                    {selectedCategory
                      ? 'Try selecting a different category or create a new note'
                      : showArchived
                        ? 'Archive some notes to see them here'
                        : 'Create your first note to get started'
                    }
                  </p>
                  {!showArchived && (
                    <Button onClick={handleCreateNote}>
                      <Plus className="h-4 w-4 mr-2" />
                      Create Note
                    </Button>
                  )}
                </motion.div>
              )}
            </div>
          </div>

          {!showArchived && (
            <Button
              onClick={handleCreateNote}
              className="fixed bottom-6 right-6 rounded-full h-14 w-14 shadow-lg hover:shadow-xl transition-all hover:scale-105 text-2xl font-bold"
              size="icon"
            >
              +
            </Button>
          )}
        </main>
      </div>

      <NoteModal
        isOpen={isNoteModalOpen}
        onClose={handleCloseModal}
        note={selectedNote}
        categories={categories}
      />

      <CreateNoteModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        categories={categories}
      />
    </div>
  )
}