"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Calendar, FileText, Activity, Pill, Bell, Plus } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// Mock data for patient dashboard
const PATIENT_DATA = {
  profile: {
    first_name: "John",
    last_name: "Patient",
    medical_record_number: "MRN-12345",
    blood_type: "O+",
    height_cm: 175,
    weight_kg: 70,
    allergies: ["Penicillin", "Shellfish"]
  },
  upcomingAppointments: [
    {
      id: 1,
      appointment_date: "2024-01-20T09:00:00Z",
      reason: "Annual Checkup",
      duration_minutes: 30,
      doctor: {
        user_profile: {
          first_name: "Sarah",
          last_name: "Smith"
        },
        specialization: "General Practice"
      }
    },
    {
      id: 2,
      appointment_date: "2024-01-25T14:30:00Z", 
      reason: "Follow-up Consultation",
      duration_minutes: 15,
      doctor: {
        user_profile: {
          first_name: "Mike",
          last_name: "Johnson"
        },
        specialization: "Cardiology"
      }
    }
  ],
  recentRecords: [
    {
      id: 1,
      visit_date: "2024-01-10T10:00:00Z",
      diagnosis: "Routine physical examination",
      doctor: {
        user_profile: {
          first_name: "Sarah",
          last_name: "Smith"
        }
      }
    }
  ],
  activePrescriptions: [
    {
      id: 1,
      medication_name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      status: "filled"
    },
    {
      id: 2,
      medication_name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      status: "pending"
    }
  ]
}

export default function PatientDashboardPage() {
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
    if (userData.role !== 'patient') {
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
                <h1 className="text-xl font-bold text-foreground">Patient Portal</h1>
                <p className="text-xs text-muted-foreground">Your Healthcare Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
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
          <h1 className="text-3xl font-bold mb-2">Welcome back, {PATIENT_DATA.profile.first_name}!</h1>
          <p className="text-muted-foreground">MRN: {PATIENT_DATA.profile.medical_record_number} • Here's your health overview</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Upcoming Appointments</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{PATIENT_DATA.upcomingAppointments.length}</div>
              <p className="text-xs text-muted-foreground">
                {PATIENT_DATA.upcomingAppointments[0]
                  ? `Next: ${new Date(PATIENT_DATA.upcomingAppointments[0].appointment_date).toLocaleDateString()}`
                  : "No upcoming appointments"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Medical Records</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{PATIENT_DATA.recentRecords.length}</div>
              <p className="text-xs text-muted-foreground">
                {PATIENT_DATA.recentRecords[0]
                  ? `Last visit: ${new Date(PATIENT_DATA.recentRecords[0].visit_date).toLocaleDateString()}`
                  : "No recent visits"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Prescriptions</CardTitle>
              <Pill className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{PATIENT_DATA.activePrescriptions.length}</div>
              <p className="text-xs text-muted-foreground">Current medications</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Health Status</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">Good</div>
              <p className="text-xs text-muted-foreground">Overall health</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Upcoming Appointments */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>Your scheduled medical appointments</CardDescription>
              </CardHeader>
              <CardContent>
                {PATIENT_DATA.upcomingAppointments.length ? (
                  <div className="space-y-4">
                    {PATIENT_DATA.upcomingAppointments.map((appointment) => (
                      <div key={appointment.id} className="flex items-center gap-4 p-4 border rounded-lg">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Calendar className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">
                            Dr. {appointment.doctor.user_profile.first_name}{" "}
                            {appointment.doctor.user_profile.last_name}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {appointment.reason || "General consultation"}
                          </p>
                          <p className="text-xs text-muted-foreground">{appointment.doctor.specialization}</p>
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
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">No upcoming appointments</p>
                    <Button>
                      <Plus className="w-4 h-4 mr-2" />
                      Book Appointment
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions & Health Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common tasks and shortcuts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Appointment
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  View Medical Records
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Pill className="w-4 h-4 mr-2" />
                  My Prescriptions
                </Button>
                <Button className="w-full justify-start bg-transparent" variant="outline">
                  <Activity className="w-4 h-4 mr-2" />
                  Lab Results
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Health Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Blood Type:</span>
                  <span className="text-sm font-medium">{PATIENT_DATA.profile.blood_type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Height:</span>
                  <span className="text-sm font-medium">{PATIENT_DATA.profile.height_cm} cm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Weight:</span>
                  <span className="text-sm font-medium">{PATIENT_DATA.profile.weight_kg} kg</span>
                </div>

                {PATIENT_DATA.profile.allergies.length > 0 && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Allergies:</p>
                    <div className="flex flex-wrap gap-1">
                      {PATIENT_DATA.profile.allergies.slice(0, 3).map((allergy, index) => (
                        <Badge key={index} variant="destructive" className="text-xs">
                          {allergy}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Update Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
