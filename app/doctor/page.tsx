"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Heart, Calendar, Users, FileText, Activity, Clock, AlertCircle, Plus, BarChart3 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// Mock data for doctor dashboard
const DOCTOR_DATA = {
  profile: {
    first_name: "Sarah",
    last_name: "Smith"
  },
  staffInfo: {
    specialization: "General Practice",
    department: "Internal Medicine"
  },
  todayAppointments: [
    {
      id: 1,
      appointment_date: "2024-01-15T09:00:00Z",
      duration_minutes: 30,
      reason: "Annual Physical",
      status: "confirmed",
      patient: {
        medical_record_number: "MRN-001",
        user_profile: {
          first_name: "John",
          last_name: "Doe"
        }
      }
    },
    {
      id: 2,
      appointment_date: "2024-01-15T10:30:00Z",
      duration_minutes: 15,
      reason: "Follow-up consultation",
      status: "confirmed",
      patient: {
        medical_record_number: "MRN-002",
        user_profile: {
          first_name: "Jane",
          last_name: "Smith"
        }
      }
    }
  ],
  upcomingAppointments: [
    {
      id: 3,
      appointment_date: "2024-01-16T14:00:00Z",
      duration_minutes: 30,
      reason: "Consultation",
      status: "scheduled",
      patient: {
        medical_record_number: "MRN-003",
        user_profile: {
          first_name: "Mike",
          last_name: "Johnson"
        }
      }
    }
  ],
  recentPatients: [
    {
      id: 1,
      patient_id: "patient-1",
      visit_date: "2024-01-14T15:00:00Z",
      diagnosis: "Hypertension management",
      created_at: "2024-01-14T15:00:00Z",
      patient: {
        medical_record_number: "MRN-004",
        user_profile: {
          first_name: "Alice",
          last_name: "Brown",
          gender: "Female"
        }
      }
    }
  ]
}

export default function DoctorDashboardPage() {
  const [currentUser, setCurrentUser] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    // Check authentication
    const user = localStorage.getItem('currentUser')
    if (!user) {
      router.push('/auth/login')
      return
    }
    
    const userData = JSON.parse(user)
    if (userData.role !== 'doctor') {
      router.push('/auth/login')
      return
    }
    
    setCurrentUser(userData)
  }, [router])

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    router.push('/auth/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Heart className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Doctor Portal</h1>
                <p className="text-xs text-muted-foreground">Patient Care Management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button size="sm" variant="outline">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </Button>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                New Patient
              </Button>
              <Badge variant="secondary" className="capitalize">
                {currentUser.name}
              </Badge>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Good morning, Dr. {DOCTOR_DATA.profile.first_name}!</h1>
          <p className="text-muted-foreground">
            {DOCTOR_DATA.staffInfo.specialization} • {DOCTOR_DATA.staffInfo.department}
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{DOCTOR_DATA.todayAppointments.length}</div>
              <p className="text-xs text-muted-foreground">
                {DOCTOR_DATA.todayAppointments.length
                  ? `Next: ${new Date(DOCTOR_DATA.todayAppointments[0].appointment_date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`
                  : "No appointments today"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Patients</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">127</div>
              <p className="text-xs text-muted-foreground">5 new this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">Lab results & reports</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Urgent Cases</CardTitle>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">2</div>
              <p className="text-xs text-muted-foreground">Require immediate attention</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="today" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="today">Today's Schedule</TabsTrigger>
            <TabsTrigger value="patients">Recent Patients</TabsTrigger>
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="reviews">Pending Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="today" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Today's Appointments</CardTitle>
                <CardDescription>Your scheduled appointments for today</CardDescription>
              </CardHeader>
              <CardContent>
                {DOCTOR_DATA.todayAppointments.length ? (
                  <div className="space-y-4">
                    {DOCTOR_DATA.todayAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Clock className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">
                              {appointment.patient.user_profile.first_name}{" "}
                              {appointment.patient.user_profile.last_name}
                            </p>
                            <Badge
                              variant={appointment.status === "confirmed" ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {appointment.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {appointment.reason || "General consultation"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            MRN: {appointment.patient.medical_record_number}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">
                            {new Date(appointment.appointment_date).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                          <p className="text-sm text-muted-foreground">{appointment.duration_minutes} min</p>
                        </div>
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No appointments scheduled for today</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="patients" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Patients</CardTitle>
                <CardDescription>Patients you've recently treated</CardDescription>
              </CardHeader>
              <CardContent>
                {DOCTOR_DATA.recentPatients.length ? (
                  <div className="space-y-4">
                    {DOCTOR_DATA.recentPatients.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Users className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">
                              {record.patient.user_profile.first_name} {record.patient.user_profile.last_name}
                            </p>
                            <Badge variant="secondary" className="text-xs">
                              {record.patient.user_profile.gender || "N/A"}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{record.diagnosis || "No diagnosis recorded"}</p>
                          <p className="text-xs text-muted-foreground">
                            Last visit: {new Date(record.visit_date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-muted-foreground">MRN</p>
                          <p className="font-mono text-sm">{record.patient.medical_record_number}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          View Record
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No recent patient records</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your appointments for the next 7 days</CardDescription>
              </CardHeader>
              <CardContent>
                {DOCTOR_DATA.upcomingAppointments.length ? (
                  <div className="space-y-4">
                    {DOCTOR_DATA.upcomingAppointments.map((appointment) => (
                      <div
                        key={appointment.id}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">
                              {appointment.patient.user_profile.first_name}{" "}
                              {appointment.patient.user_profile.last_name}
                            </p>
                            <Badge
                              variant={appointment.status === "confirmed" ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {appointment.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {appointment.reason || "General consultation"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{new Date(appointment.appointment_date).toLocaleDateString()}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(appointment.appointment_date).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                        <Button size="sm" variant="outline">
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No upcoming appointments</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pending Reviews</CardTitle>
                <CardDescription>Lab results and reports requiring your attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                      <AlertCircle className="w-6 h-6 text-destructive" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Blood Work - Sarah Johnson</p>
                      <p className="text-sm text-muted-foreground">Complete Blood Count - Abnormal values detected</p>
                      <p className="text-xs text-muted-foreground">Received: 2 hours ago</p>
                    </div>
                    <Badge variant="destructive">Urgent</Badge>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>

                  <div className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Activity className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">X-Ray Results - Michael Chen</p>
                      <p className="text-sm text-muted-foreground">Chest X-Ray - Routine screening</p>
                      <p className="text-xs text-muted-foreground">Received: 1 day ago</p>
                    </div>
                    <Badge variant="secondary">Normal</Badge>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
