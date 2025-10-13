"use client"

import { useState } from "react"
import { User, CreditCard, History, Settings, Bell, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"

export default function AccountPage() {
    const [emailNotifications, setEmailNotifications] = useState(true)
    const [pushNotifications, setPushNotifications] = useState(false)

    // Mock user data
    const user = {
        name: "John Doe",
        email: "john.doe@example.com",
        plan: "Plus",
        consultationsThisMonth: 12,
        imagesScannedThisMonth: 3,
    }

    const consultationHistory = [
        {
            id: 1,
            date: "2025-01-10",
            topic: "Headache and fever symptoms",
            recommendation: "Primary Care Physician",
        },
        {
            id: 2,
            date: "2025-01-08",
            topic: "Skin rash on arm",
            recommendation: "Dermatologist",
        },
        {
            id: 3,
            date: "2025-01-05",
            topic: "Lower back pain",
            recommendation: "Physical Therapist",
        },
    ]

    return (
        <main className="container px-4 py-8 max-w-5xl mx-auto">
            <div className="mb-8">
                <h1 className="font-bold text-3xl mb-2">My Account</h1>
                <p className="text-muted-foreground">Manage your profile, subscription, and consultation history.</p>
            </div>

            <Tabs defaultValue="profile" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="subscription">Subscription</TabsTrigger>
                    <TabsTrigger value="history">History</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Profile Information
                            </CardTitle>
                            <CardDescription>Update your personal information and contact details.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input id="name" defaultValue={user.name} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <Input id="email" type="email" defaultValue={user.email} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="phone">Phone Number</Label>
                                <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
                            </div>
                            <Button>Save Changes</Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Shield className="h-5 w-5" />
                                Security
                            </CardTitle>
                            <CardDescription>Manage your password and security settings.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="current-password">Current Password</Label>
                                <Input id="current-password" type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="new-password">New Password</Label>
                                <Input id="new-password" type="password" />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirm New Password</Label>
                                <Input id="confirm-password" type="password" />
                            </div>
                            <Button>Update Password</Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="subscription" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CreditCard className="h-5 w-5" />
                                Current Plan
                            </CardTitle>
                            <CardDescription>Manage your subscription and billing information.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between p-4 border rounded-lg">
                                <div>
                                    <h3 className="font-semibold text-lg">{user.plan} Plan</h3>
                                    <p className="text-muted-foreground text-sm">$19/month</p>
                                </div>
                                <Button variant="outline" className="bg-transparent">
                                    Change Plan
                                </Button>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-semibold">Usage This Month</h3>
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="p-4 border rounded-lg">
                                        <p className="text-muted-foreground text-sm mb-1">Consultations</p>
                                        <p className="font-semibold text-2xl">{user.consultationsThisMonth}</p>
                                        <p className="text-muted-foreground text-xs">Unlimited</p>
                                    </div>
                                    <div className="p-4 border rounded-lg">
                                        <p className="text-muted-foreground text-sm mb-1">Image Scans</p>
                                        <p className="font-semibold text-2xl">{user.imagesScannedThisMonth} / 10</p>
                                        <p className="text-muted-foreground text-xs">Resets monthly</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="font-semibold">Payment Method</h3>
                                <div className="flex items-center justify-between p-4 border rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-14 bg-muted rounded flex items-center justify-center">
                                            <span className="font-mono text-xs">VISA</span>
                                        </div>
                                        <div>
                                            <p className="font-medium text-sm">•••• •••• •••• 4242</p>
                                            <p className="text-muted-foreground text-xs">Expires 12/26</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" className="bg-transparent">
                                        Update
                                    </Button>
                                </div>
                            </div>

                            <div className="pt-4 border-t">
                                <Button variant="destructive" className="bg-transparent" size="sm">
                                    Cancel Subscription
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="history" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <History className="h-5 w-5" />
                                Consultation History
                            </CardTitle>
                            <CardDescription>View your past consultations and recommendations.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {consultationHistory.map((consultation) => (
                                    <div key={consultation.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                                        <div className="flex items-start justify-between mb-2">
                                            <h3 className="font-semibold">{consultation.topic}</h3>
                                            <span className="text-muted-foreground text-xs">{consultation.date}</span>
                                        </div>
                                        <p className="text-muted-foreground text-sm mb-3">Recommended: {consultation.recommendation}</p>
                                        <Button variant="outline" size="sm" className="bg-transparent">
                                            View Details
                                        </Button>
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" className="w-full mt-4 bg-transparent">
                                Load More
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="settings" className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Bell className="h-5 w-5" />
                                Notifications
                            </CardTitle>
                            <CardDescription>Manage how you receive notifications from Kia.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label htmlFor="email-notifications">Email Notifications</Label>
                                    <p className="text-muted-foreground text-sm">Receive consultation summaries and health tips</p>
                                </div>
                                <Switch id="email-notifications" checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label htmlFor="push-notifications">Push Notifications</Label>
                                    <p className="text-muted-foreground text-sm">Get alerts for important health updates</p>
                                </div>
                                <Switch id="push-notifications" checked={pushNotifications} onCheckedChange={setPushNotifications} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Settings className="h-5 w-5" />
                                Preferences
                            </CardTitle>
                            <CardDescription>Customize your Kia experience.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="language">Language</Label>
                                <select
                                    id="language"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                >
                                    <option>English</option>
                                    <option>Spanish</option>
                                    <option>French</option>
                                    <option>German</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="timezone">Timezone</Label>
                                <select
                                    id="timezone"
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                                >
                                    <option>Eastern Time (ET)</option>
                                    <option>Central Time (CT)</option>
                                    <option>Mountain Time (MT)</option>
                                    <option>Pacific Time (PT)</option>
                                </select>
                            </div>
                            <Button>Save Preferences</Button>
                        </CardContent>
                    </Card>

                    <Card className="border-destructive/50">
                        <CardHeader>
                            <CardTitle className="text-destructive">Danger Zone</CardTitle>
                            <CardDescription>Irreversible actions for your account.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-sm">Delete All Consultation History</p>
                                    <p className="text-muted-foreground text-xs">This action cannot be undone</p>
                                </div>
                                <Button variant="destructive" size="sm" className="bg-transparent">
                                    Delete History
                                </Button>
                            </div>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-sm">Delete Account</p>
                                    <p className="text-muted-foreground text-xs">Permanently delete your account and all data</p>
                                </div>
                                <Button variant="destructive" size="sm">
                                    Delete Account
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </main>
    )
}
