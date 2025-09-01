import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Archive, FileText, Tag, Settings } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Category } from '@/types'
import { cn } from '@/lib/utils'

interface SidebarProps {
  isOpen: boolean
  categories: Category[]
  selectedCategory: string | null
  setSelectedCategory: (categoryId: string | null) => void
  showArchived: boolean
  setShowArchived: (show: boolean) => void
  className?: string
}

const categoryColors: Record<string, string> = {
  'red': 'bg-red-500',
  'blue': 'bg-blue-500',
  'green': 'bg-green-500',
  'yellow': 'bg-yellow-500',
  'purple': 'bg-purple-500',
  'pink': 'bg-pink-500',
  'indigo': 'bg-indigo-500',
  'gray': 'bg-gray-500',
}

export default function Sidebar({
  isOpen,
  categories,
  selectedCategory,
  setSelectedCategory,
  showArchived,
  setShowArchived,
  className
}: SidebarProps) {
  const navigate = useNavigate()
  return (
    <aside 
      className={cn(
        "bg-white border-r border-gray-200 w-64 h-full fixed lg:static lg:translate-x-0 transition-transform duration-300 ease-in-out z-30",
        isOpen ? "translate-x-0" : "-translate-x-full",
        className
      )}
    >
      <div className="p-4 space-y-6">
        <div>
          <h2 className="text-sm font-medium text-gray-900 mb-3 flex items-center">
            <FileText className="h-4 w-4 mr-2" />
            Views
          </h2>
          <div className="space-y-1">
            <Button
              variant={!showArchived ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => {
                setShowArchived(false)
                setSelectedCategory(null)
              }}
            >
              <FileText className="h-4 w-4 mr-2" />
              Active Notes
            </Button>
            <Button
              variant={showArchived ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => {
                setShowArchived(true)
                setSelectedCategory(null)
              }}
            >
              <Archive className="h-4 w-4 mr-2" />
              Archived Notes
            </Button>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-gray-900 flex items-center">
              <Tag className="h-4 w-4 mr-2" />
              Categorías
            </h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/categories')}
              className="h-6 w-6 p-0 text-gray-500 hover:text-gray-700"
              title="Gestionar Categorías"
            >
              <Settings className="h-3 w-3" />
            </Button>
          </div>
          <div className="space-y-1">
            <Button
              variant={selectedCategory === null ? "secondary" : "ghost"}
              className="w-full justify-start"
              onClick={() => setSelectedCategory(null)}
            >
              Todas las Categorías
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "secondary" : "ghost"}
                className="w-full justify-start"
                onClick={() => setSelectedCategory(category.id)}
              >
                <div className="flex items-center">
                  <div 
                    className={cn(
                      "w-3 h-3 rounded-full mr-3",
                      categoryColors[category.color] || 'bg-gray-500'
                    )}
                  />
                  <span className="truncate">{category.name}</span>
                </div>
              </Button>
            ))}
            {categories.length === 0 && (
              <div className="text-xs text-gray-500 text-center py-2">
                Sin categorías
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}