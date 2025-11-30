import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { tasksByStatus } from "@/lib/data"
import { PlusCircle, MoreVertical } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const statusStyles = {
  "To Do": "bg-blue-500",
  "In Progress": "bg-yellow-500",
  "Done": "bg-green-500",
}

export default function TasksPage() {
  const statuses = ["To Do", "In Progress", "Done"]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-headline font-bold">Tasks</h1>
          <p className="text-muted-foreground">
            Assign tasks to members and track their progress.
          </p>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Task
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {statuses.map(status => (
          <div key={status} className="space-y-4">
            <div className="flex items-center gap-2">
              <div className={`h-2 w-2 rounded-full ${statusStyles[status as keyof typeof statusStyles]}`} />
              <h2 className="font-semibold font-headline">{status}</h2>
              <span className="text-sm text-muted-foreground">({tasksByStatus[status as keyof typeof tasksByStatus].length})</span>
            </div>
            <div className="space-y-4">
              {(tasksByStatus[status as keyof typeof tasksByStatus] || []).map(task => (
                <Card key={task.id}>
                  <CardHeader className="flex flex-row items-start justify-between pb-2">
                    <CardTitle className="text-base">{task.title}</CardTitle>
                     <Badge variant={task.priority === "High" ? "destructive" : task.priority === "Medium" ? "secondary" : "outline"} className="capitalize">{task.priority}</Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{task.description}</p>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
                    <span>Due: {task.dueDate}</span>
                     <Avatar className="h-6 w-6">
                       <AvatarImage data-ai-hint="person face" src={`https://picsum.photos/seed/${task.assignee}/30/30`} />
                       <AvatarFallback>{task.assignee.charAt(0)}</AvatarFallback>
                     </Avatar>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
