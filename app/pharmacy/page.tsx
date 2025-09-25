"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Pill, Package, AlertTriangle, Search, Plus, TrendingDown, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

// Mock data for pharmacy dashboard
const PHARMACY_DATA = {
  profile: {
    first_name: "Mike",
    last_name: "Pharmacy"
  },
  pendingPrescriptions: [
    {
      id: 1,
      medication_name: "Lisinopril",
      dosage: "10mg",
      frequency: "Once daily",
      status: "pending",
      quantity: 30,
      refills_remaining: 5,
      created_at: "2024-01-15T09:00:00Z",
      patient: {
        user_profile: {
          first_name: "John",
          last_name: "Smith"
        }
      },
      doctor: {
        user_profile: {
          first_name: "Sarah",
          last_name: "Johnson"
        }
      }
    },
    {
      id: 2,
      medication_name: "Metformin",
      dosage: "500mg",
      frequency: "Twice daily",
      status: "pending",
      quantity: 60,
      refills_remaining: 3,
      created_at: "2024-01-15T10:30:00Z",
      patient: {
        user_profile: {
          first_name: "Jane",
          last_name: "Doe"
        }
      },
      doctor: {
        user_profile: {
          first_name: "Michael",
          last_name: "Brown"
        }
      }
    }
  ],
  lowStockItems: [
    {
      id: 1,
      item_name: "Amoxicillin 500mg",
      item_type: "Antibiotic",
      current_stock: 25,
      minimum_stock: 100
    },
    {
      id: 2,
      item_name: "Insulin Pens",
      item_type: "Diabetes Medication",
      current_stock: 15,
      minimum_stock: 50
    }
  ],
  expiringItems: [
    {
      id: 1,
      item_name: "Aspirin 325mg",
      current_stock: 200,
      expiry_date: "2024-02-10"
    },
    {
      id: 2,
      item_name: "Vitamin D3",
      current_stock: 150,
      expiry_date: "2024-02-15"
    }
  ],
  recentTransactions: [
    {
      id: 1,
      item_name: "Paracetamol 500mg",
      item_type: "Pain Relief",
      current_stock: 500,
      unit_price: 0.25,
      updated_at: "2024-01-15T08:00:00Z"
    },
    {
      id: 2,
      item_name: "Blood Pressure Monitor",
      item_type: "Medical Device",
      current_stock: 10,
      unit_price: 89.99,
      updated_at: "2024-01-14T16:30:00Z"
    }
  ]
}

export default function PharmacyDashboardPage() {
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
    if (userData.role !== 'pharmacist') {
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

  const totalPendingPrescriptions = PHARMACY_DATA.pendingPrescriptions.length
  const totalLowStockItems = PHARMACY_DATA.lowStockItems.length
  const totalExpiringItems = PHARMACY_DATA.expiringItems.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Pill className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Pharmacy Portal</h1>
                <p className="text-xs text-muted-foreground">Medication & Inventory Management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Item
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
          <h1 className="text-3xl font-bold mb-2">Good morning, {PHARMACY_DATA.profile.first_name}!</h1>
          <p className="text-muted-foreground">Pharmacy operations and inventory overview</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Prescriptions</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalPendingPrescriptions}</div>
              <p className="text-xs text-muted-foreground">Awaiting fulfillment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Low Stock Items</CardTitle>
              <TrendingDown className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{totalLowStockItems}</div>
              <p className="text-xs text-muted-foreground">Need reordering</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
              <AlertTriangle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{totalExpiringItems}</div>
              <p className="text-xs text-muted-foreground">Next 30 days</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Filled</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">24</div>
              <p className="text-xs text-muted-foreground">Prescriptions completed</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Pharmacy Tabs */}
        <Tabs defaultValue="prescriptions" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
          </TabsList>

          <TabsContent value="prescriptions" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Prescription Management</h3>
                <p className="text-sm text-muted-foreground">Process and fulfill patient prescriptions</p>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input placeholder="Search prescriptions..." className="pl-10 w-64" />
                </div>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Pending Prescriptions</CardTitle>
                <CardDescription>Prescriptions awaiting fulfillment</CardDescription>
              </CardHeader>
              <CardContent>
                {PHARMACY_DATA.pendingPrescriptions.length ? (
                  <div className="space-y-4">
                    {PHARMACY_DATA.pendingPrescriptions.map((prescription) => (
                      <div
                        key={prescription.id}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Pill className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-medium">{prescription.medication_name}</p>
                            <Badge variant="secondary" className="text-xs">
                              {prescription.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {prescription.patient.user_profile.first_name}{" "}
                            {prescription.patient.user_profile.last_name} • {prescription.dosage} •{" "}
                            {prescription.frequency}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Prescribed by Dr. {prescription.doctor.user_profile.first_name}{" "}
                            {prescription.doctor.user_profile.last_name} •{" "}
                            {new Date(prescription.created_at).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">Qty: {prescription.quantity}</p>
                          <p className="text-xs text-muted-foreground">Refills: {prescription.refills_remaining}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            View
                          </Button>
                          <Button size="sm">Fill</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No pending prescriptions</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="inventory" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Inventory Management</h3>
                <p className="text-sm text-muted-foreground">Track medications and medical supplies</p>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input placeholder="Search inventory..." className="pl-10 w-64" />
                </div>
                <Button size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Item
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Low Stock Items */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingDown className="w-5 h-5 text-destructive" />
                    Low Stock Items
                  </CardTitle>
                  <CardDescription>Items that need reordering</CardDescription>
                </CardHeader>
                <CardContent>
                  {PHARMACY_DATA.lowStockItems.length ? (
                    <div className="space-y-3">
                      {PHARMACY_DATA.lowStockItems.slice(0, 5).map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{item.item_name}</p>
                            <p className="text-sm text-muted-foreground">{item.item_type}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-destructive">{item.current_stock} units</p>
                            <p className="text-xs text-muted-foreground">Min: {item.minimum_stock}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground">All items well stocked</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Expiring Items */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-600" />
                    Expiring Soon
                  </CardTitle>
                  <CardDescription>Items expiring in the next 30 days</CardDescription>
                </CardHeader>
                <CardContent>
                  {PHARMACY_DATA.expiringItems.length ? (
                    <div className="space-y-3">
                      {PHARMACY_DATA.expiringItems.slice(0, 5).map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{item.item_name}</p>
                            <p className="text-sm text-muted-foreground">{item.current_stock} units</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-yellow-600">
                              {item.expiry_date ? new Date(item.expiry_date).toLocaleDateString() : "No date"}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {item.expiry_date
                                ? `${Math.ceil((new Date(item.expiry_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days`
                                : "Unknown"}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-muted-foreground">No items expiring soon</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Recent Inventory Updates */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Inventory Updates</CardTitle>
                <CardDescription>Latest changes to inventory items</CardDescription>
              </CardHeader>
              <CardContent>
                {PHARMACY_DATA.recentTransactions.length ? (
                  <div className="space-y-4">
                    {PHARMACY_DATA.recentTransactions.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-3 border rounded-lg">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Package className="w-5 h-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{item.item_name}</p>
                          <p className="text-sm text-muted-foreground">
                            {item.item_type} • Stock: {item.current_stock} units
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium">
                            ${item.unit_price ? Number(item.unit_price).toFixed(2) : "N/A"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(item.updated_at).toLocaleDateString()}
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
                    <Package className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No recent inventory updates</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-destructive" />
                  System Alerts
                </CardTitle>
                <CardDescription>Important notifications requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Critical Stock Alert */}
                  <div className="flex items-center gap-4 p-4 border rounded-lg border-destructive/20 bg-destructive/5">
                    <div className="w-10 h-10 bg-destructive/10 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Critical Stock Levels</p>
                      <p className="text-sm text-muted-foreground">
                        {totalLowStockItems} items below minimum stock levels
                      </p>
                    </div>
                    <Badge variant="destructive">Critical</Badge>
                  </div>

                  {/* Expiring Items Alert */}
                  <div className="flex items-center gap-4 p-4 border rounded-lg border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-900/20">
                    <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900/50 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Items Expiring Soon</p>
                      <p className="text-sm text-muted-foreground">{totalExpiringItems} items expire within 30 days</p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-400"
                    >
                      Warning
                    </Badge>
                  </div>

                  {/* Pending Prescriptions Alert */}
                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Pill className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">Pending Prescriptions</p>
                      <p className="text-sm text-muted-foreground">
                        {totalPendingPrescriptions} prescriptions awaiting fulfillment
                      </p>
                    </div>
                    <Badge variant="secondary">Info</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-base">Prescription Analytics</CardTitle>
                  <CardDescription>Fulfillment rates and processing times</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-base">Inventory Turnover</CardTitle>
                  <CardDescription>Stock movement and usage patterns</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-base">Expiry Management</CardTitle>
                  <CardDescription>Waste reduction and expiry tracking</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-base">Cost Analysis</CardTitle>
                  <CardDescription>Medication costs and supplier analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-base">Patient Compliance</CardTitle>
                  <CardDescription>Prescription pickup and adherence rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Generate Report
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:bg-accent/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-base">Regulatory Compliance</CardTitle>
                  <CardDescription>DEA and FDA compliance tracking</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Generate Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
