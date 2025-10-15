// "use client"
//
// import { useEffect, useState } from "react"
// import { useSession } from "next-auth/react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Bell, BellOff, X } from "lucide-react"
//
// export function NotificationPermission() {
//     const { data: session, status } = useSession()
//     const [permission, setPermission] = useState<NotificationPermission>("default")
//     const [isSubscribed, setIsSubscribed] = useState(false)
//     const [showPrompt, setShowPrompt] = useState(false)
//     const [isLoading, setIsLoading] = useState(false)
//
//     // Early return if session is still loading to prevent SSR errors
//     if (status === "loading") {
//         return null
//     }
//
//     useEffect(() => {
//         if ("Notification" in window) {
//             setPermission(Notification.permission)
//             checkSubscription()
//         }
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//     }, [session])
//
//     useEffect(() => {
//         // Show prompt after 5 seconds if user is logged in and hasn't granted permission
//         if (session && permission === "default" && !isSubscribed) {
//             const timer = setTimeout(() => {
//                 setShowPrompt(true)
//             }, 5000)
//             return () => clearTimeout(timer)
//         }
//     }, [session, permission, isSubscribed])
//
//     async function checkSubscription() {
//         if ("serviceWorker" in navigator && "PushManager" in window) {
//             try {
//                 const registration = await navigator.serviceWorker.ready
//                 const subscription = await registration.pushManager.getSubscription()
//                 setIsSubscribed(!!subscription)
//             } catch (error) {
//                 console.error("Error checking subscription:", error)
//             }
//         }
//     }
//
//     async function subscribeToPush() {
//         if (!session) return
//
//         setIsLoading(true)
//         try {
//             // Request notification permission
//             const permission = await Notification.requestPermission()
//             setPermission(permission)
//
//             if (permission !== "granted") {
//                 alert("Please enable notifications to receive updates from Kia")
//                 setIsLoading(false)
//                 return
//             }
//
//             // Register service worker
//             const registration = await navigator.serviceWorker.register("/sw.js")
//             await navigator.serviceWorker.ready
//
//             // Subscribe to push notifications
//             const subscription = await registration.pushManager.subscribe({
//                 userVisibleOnly: true,
//                 applicationServerKey: urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!),
//             })
//
//             // Send subscription to server
//             const response = await fetch("/api/notifications/subscribe", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify(subscription.toJSON()),
//             })
//
//             if (response.ok) {
//                 setIsSubscribed(true)
//                 setShowPrompt(false)
//                 alert("Successfully subscribed to notifications!")
//             } else {
//                 throw new Error("Failed to save subscription")
//             }
//         } catch (error) {
//             console.error("Error subscribing to push:", error)
//             alert("Failed to enable notifications. Please try again.")
//         } finally {
//             setIsLoading(false)
//         }
//     }
//
//     async function unsubscribeFromPush() {
//         setIsLoading(true)
//         try {
//             const registration = await navigator.serviceWorker.ready
//             const subscription = await registration.pushManager.getSubscription()
//
//             if (subscription) {
//                 await subscription.unsubscribe()
//                 setIsSubscribed(false)
//                 alert("Successfully unsubscribed from notifications")
//             }
//         } catch (error) {
//             console.error("Error unsubscribing:", error)
//             alert("Failed to unsubscribe. Please try again.")
//         } finally {
//             setIsLoading(false)
//         }
//     }
//
//     // Helper function to convert VAPID key
//     function urlBase64ToUint8Array(base64String: string) {
//         const padding = "=".repeat((4 - (base64String.length % 4)) % 4)
//         const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/")
//         const rawData = window.atob(base64)
//         const outputArray = new Uint8Array(rawData.length)
//         for (let i = 0; i < rawData.length; ++i) {
//             outputArray[i] = rawData.charCodeAt(i)
//         }
//         return outputArray
//     }
//
//     if (!session || !("Notification" in window)) return null
//
//     if (!showPrompt && !isSubscribed) return null
//
//     return (
//         <div className="fixed bottom-4 right-4 z-50 max-w-sm">
//             <Card className="shadow-lg">
//                 <CardHeader className="relative pb-3">
//                     <Button
//                         variant="ghost"
//                         size="icon"
//                         className="absolute right-2 top-2 h-6 w-6"
//                         onClick={() => setShowPrompt(false)}
//                     >
//                         <X className="h-4 w-4" />
//                     </Button>
//                     <div className="flex items-center gap-2">
//                         <Bell className="h-5 w-5 text-primary" />
//                         <CardTitle className="text-lg">Enable Notifications</CardTitle>
//                     </div>
//                     <CardDescription>Stay updated with your consultation results and health reminders</CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-2">
//                     {!isSubscribed ? (
//                         <Button onClick={subscribeToPush} disabled={isLoading} className="w-full">
//                             <Bell className="mr-2 h-4 w-4" />
//                             {isLoading ? "Enabling..." : "Enable Notifications"}
//                         </Button>
//                     ) : (
//                         <div className="space-y-2">
//                             <p className="text-sm text-muted-foreground">Notifications are enabled</p>
//                             <Button
//                                 onClick={unsubscribeFromPush}
//                                 disabled={isLoading}
//                                 variant="outline"
//                                 className="w-full bg-transparent"
//                             >
//                                 <BellOff className="mr-2 h-4 w-4" />
//                                 {isLoading ? "Disabling..." : "Disable Notifications"}
//                             </Button>
//                         </div>
//                     )}
//                 </CardContent>
//             </Card>
//         </div>
//     )
// }