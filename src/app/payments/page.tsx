import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { payments } from "@/lib/data"
import { FileText, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu"

export default function PaymentsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline">Payments</CardTitle>
          <CardDescription>Track payments and generate bills for each member.</CardDescription>
        </div>
        <Button size="sm">
          <FileText className="h-4 w-4 mr-2" />
          Generate Bills
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead className="hidden sm:table-cell">Bill Period</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {payments.map((payment) => (
              <TableRow key={payment.id}>
                <TableCell className="font-medium">{payment.member}</TableCell>
                <TableCell className="hidden sm:table-cell">{payment.period}</TableCell>
                <TableCell>${payment.amount.toFixed(2)}</TableCell>
                <TableCell className="text-center">
                  <Badge variant={payment.status === "Paid" ? "default" : "destructive"} className="bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400 data-[status=unpaid]:bg-red-500/20 data-[status=unpaid]:text-red-700 dark:data-[status=unpaid]:bg-red-500/10 dark:data-[status=unpaid]:text-red-400" data-status={payment.status.toLowerCase()}>
                    {payment.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>View Bill</DropdownMenuItem>
                      <DropdownMenuItem>Mark as Paid</DropdownMenuItem>
                      <DropdownMenuItem>Send Reminder</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
