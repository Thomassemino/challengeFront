import { useState, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Trash2, Plus } from 'lucide-react'
import { categoriesApi } from '@/lib/api'
import { Category } from '@/types'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const availableColors = [
  { name: 'Rojo', value: 'red', class: 'bg-red-500' },
  { name: 'Azul', value: 'blue', class: 'bg-blue-500' },
  { name: 'Verde', value: 'green', class: 'bg-green-500' },
  { name: 'Amarillo', value: 'yellow', class: 'bg-yellow-500' },
  { name: 'Morado', value: 'purple', class: 'bg-purple-500' },
  { name: 'Rosa', value: 'pink', class: 'bg-pink-500' },
  { name: 'Índigo', value: 'indigo', class: 'bg-indigo-500' },
  { name: 'Gris', value: 'gray', class: 'bg-gray-500' },
]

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

export default function CategoriesPage() {
  const [name, setName] = useState('')
  const [selectedColor, setSelectedColor] = useState('blue')
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: categories = [], isLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.getAll
  })

  const createMutation = useMutation({
    mutationFn: ({ name, color }: { name: string, color: string }) => 
      categoriesApi.create(name, color),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      setName('')
      setSelectedColor('blue')
    },
    onError: (error) => {
      console.error('Error creating category:', error)
      alert('Error al crear la categoría')
    }
  })

  const deleteMutation = useMutation({
    mutationFn: categoriesApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
    },
    onError: (error) => {
      console.error('Error deleting category:', error)
      alert('Error al eliminar la categoría')
    }
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim()) {
      alert('Por favor ingresa un nombre para la categoría')
      return
    }

    const existingCategory = categories.find(cat => 
      cat.name.toLowerCase() === name.trim().toLowerCase()
    )

    if (existingCategory) {
      alert('Ya existe una categoría con ese nombre')
      return
    }

    createMutation.mutate({ name: name.trim(), color: selectedColor })
  }

  const handleDelete = (id: string, name: string) => {
    if (confirm(`¿Estás seguro de que quieres eliminar la categoría "${name}"?`)) {
      deleteMutation.mutate(id)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto flex items-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/notes')}
            className="mr-4"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold text-gray-900">Gestión de Categorías</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Crear Nueva Categoría
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="categoryName">Nombre de la categoría *</Label>
                  <Input
                    id="categoryName"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej: Trabajo, Personal, Ideas..."
                    required
                  />
                </div>
                
                <div>
                  <Label>Color *</Label>
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {availableColors.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => setSelectedColor(color.value)}
                        className={cn(
                          "flex items-center space-x-2 p-2 rounded-lg border-2 transition-all hover:scale-105",
                          selectedColor === color.value
                            ? "border-primary bg-primary/10"
                            : "border-gray-200 hover:border-gray-300"
                        )}
                      >
                        <div className={cn("w-4 h-4 rounded-full", color.class)} />
                        <span className="text-xs font-medium">{color.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full"
                  disabled={createMutation.isPending || !name.trim()}
                >
                  {createMutation.isPending ? 'Creando...' : 'Crear Categoría'}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                Categorías Existentes ({categories.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {categories.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">🏷️</div>
                  <p>No hay categorías creadas</p>
                  <p className="text-sm">Crea tu primera categoría para organizar tus notas</p>
                </div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  <AnimatePresence>
                    {categories.map((category) => (
                      <motion.div
                        key={category.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-center">
                          <div 
                            className={cn(
                              "w-4 h-4 rounded-full mr-3",
                              availableColors.find(c => c.value === category.color)?.class || 'bg-gray-500'
                            )}
                          />
                          <span className="font-medium">{category.name}</span>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(category.id, category.name)}
                          className="text-destructive hover:text-destructive h-8 w-8 p-0"
                          disabled={deleteMutation.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {categories.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Vista Previa</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-3">
                Así se ven tus categorías en las notas:
              </p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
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
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}