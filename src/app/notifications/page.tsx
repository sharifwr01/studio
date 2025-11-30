"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"

const notificationSettings = [
  { id: "mealBooking", title: "Meal Booking Reminder", description: "Remind members to book their meals." },
  { id: "paymentDue", title: "Payment Due Reminder", description: "Notify members about upcoming bill payments." },
  { id: "taskAssigned", title: "New Task Assigned", description: "Alert a member when a new task is assigned to them." },
]

export default function NotificationsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-headline font-bold">Notifications</h1>
        <p className="text-muted-foreground">
          Generates custom messages and sets timing rules for each type of message.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Message Settings</CardTitle>
          <CardDescription>Customize the notifications sent to members.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {notificationSettings.map((setting, index) => (
              <div key={setting.id}>
                <div className="grid gap-6">
                  <div className="grid gap-3">
                    <div className="flex items-center justify-between">
                      <Label htmlFor={setting.id} className="text-lg font-medium">{setting.title}</Label>
                      <Switch id={setting.id} defaultChecked={index % 2 === 0} />
                    </div>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                  </div>

                  <div className="grid gap-3">
                    <Label htmlFor={`${setting.id}-message`}>Custom Message</Label>
                    <Input id={`${setting.id}-message`} defaultValue={`Hi {memberName}, this is a reminder for ${setting.title.toLowerCase()}.`} />
                  </div>

                  <div className="grid gap-3">
                    <Label htmlFor={`${setting.id}-timing`}>Timing Rule</Label>
                    <Select defaultValue="daily">
                      <SelectTrigger id={`${setting.id}-timing`} className="w-[180px]">
                        <SelectValue placeholder="Select timing" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="before_deadline">Before Deadline</SelectItem>
                        <SelectItem value="instant">Instantly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                {index < notificationSettings.length - 1 && <Separator className="my-8" />}
              </div>
            ))}
            <Button type="submit">Save Settings</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
