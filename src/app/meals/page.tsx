import { Calendar } from "@/components/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function MealsPage() {
  return (
    <div className="flex justify-center items-start pt-8">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="font-headline">Meal Planning & Booking</CardTitle>
          <CardDescription>Plan and book your meals in advance. Click a date to book.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex justify-center">
            <Calendar
              mode="single"
              className="rounded-md border"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
