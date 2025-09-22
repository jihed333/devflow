"use client"

import { useEffect, useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Settings, Bell, Shield, Palette, Users, AlertTriangle, Plus } from "lucide-react"
import { useTheme } from "next-themes"
import { useI18n } from "@/lib/i18n"

export default function SettingsPage() {
  const { resolvedTheme, setTheme } = useTheme()
  const { t, locale, setLocale } = useI18n()
  const [breakInterval, setBreakInterval] = useState([25])
  const [workHours, setWorkHours] = useState([8])
  const [notifications, setNotifications] = useState({
    breaks: true,
    deadlines: true,
    achievements: false,
    weeklyReports: true,
  })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="flex h-screen bg-background">
      <Sidebar className="hidden w-64 md:block" />

      <div className="flex flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-auto p-4 md:p-6">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-6 text-2xl font-bold">{t("settings.title")}</h1>

            <Tabs defaultValue="general" className="space-y-6">
              <TabsList>
                <TabsTrigger value="general">{t("tabs.general")}</TabsTrigger>
                <TabsTrigger value="notifications">{t("tabs.notifications")}</TabsTrigger>
                <TabsTrigger value="privacy">{t("tabs.privacy")}</TabsTrigger>
                <TabsTrigger value="team">{t("tabs.team")}</TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Settings className="h-5 w-5" />
                      {t("general.generalSettings")}
                    </CardTitle>
                    <CardDescription>{t("general.generalSettingsDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>{t("general.breakInterval")}</Label>
                        <div className="px-3">
                          <Slider
                            value={breakInterval}
                            onValueChange={setBreakInterval}
                            max={60}
                            min={15}
                            step={5}
                            className="w-full"
                          />
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>15 {t("unit.minutes")}</span>
                          <span className="font-medium">{breakInterval[0]} {t("unit.minutes")}</span>
                          <span>60 {t("unit.minutes")}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label>{t("general.dailyWorkHoursTarget")}</Label>
                        <div className="px-3">
                          <Slider
                            value={workHours}
                            onValueChange={setWorkHours}
                            max={12}
                            min={4}
                            step={0.5}
                            className="w-full"
                          />
                        </div>
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>4 {t("unit.hours")}</span>
                          <span className="font-medium">{workHours[0]} {t("unit.hours")}</span>
                          <span>12 {t("unit.hours")}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="timezone">{t("general.timezone")}</Label>
                        <Select defaultValue="utc-5">
                          <SelectTrigger>
                            <SelectValue placeholder={t("general.selectTimezone")} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="utc-8">{t("timezone.pacific")}</SelectItem>
                            <SelectItem value="utc-7">{t("timezone.mountain")}</SelectItem>
                            <SelectItem value="utc-6">{t("timezone.central")}</SelectItem>
                            <SelectItem value="utc-5">{t("timezone.eastern")}</SelectItem>
                            <SelectItem value="utc+0">{t("timezone.utc")}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="language">{t("label.language")}</Label>
                        <Select defaultValue={locale} onValueChange={(val) => setLocale(val as any)}>
                          <SelectTrigger>
                            <SelectValue placeholder={t("label.language")} />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en">{t("lang.english")}</SelectItem>
                            <SelectItem value="ar">{t("lang.arabic")}</SelectItem>
                            <SelectItem value="fr">{t("lang.french")}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Palette className="h-5 w-5" />
                      {t("appearance.title")}
                    </CardTitle>
                    <CardDescription>{t("appearance.description")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("appearance.darkMode")}</Label>
                        <p className="text-sm text-muted-foreground">{t("appearance.darkModeDesc")}</p>
                      </div>
                      <Switch
                        checked={mounted && resolvedTheme === "dark"}
                        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
                        aria-label="Toggle dark mode"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("appearance.compactView")}</Label>
                        <p className="text-sm text-muted-foreground">{t("appearance.compactViewDesc")}</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("appearance.showAnimations")}</Label>
                        <p className="text-sm text-muted-foreground">{t("appearance.showAnimationsDesc")}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="notifications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5" />
                      {t("notifications.notificationPreferences")}
                    </CardTitle>
                    <CardDescription>{t("notifications.description")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("notifications.breakReminders")}</Label>
                        <p className="text-sm text-muted-foreground">{t("notifications.breakRemindersDesc")}</p>
                      </div>
                      <Switch
                        checked={notifications.breaks}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, breaks: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("notifications.deadlineAlerts")}</Label>
                        <p className="text-sm text-muted-foreground">{t("notifications.deadlineAlertsDesc")}</p>
                      </div>
                      <Switch
                        checked={notifications.deadlines}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, deadlines: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("notifications.achievementNotifications")}</Label>
                        <p className="text-sm text-muted-foreground">{t("notifications.achievementNotificationsDesc")}</p>
                      </div>
                      <Switch
                        checked={notifications.achievements}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, achievements: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("notifications.weeklyReports")}</Label>
                        <p className="text-sm text-muted-foreground">{t("notifications.weeklyReportsDesc")}</p>
                      </div>
                      <Switch
                        checked={notifications.weeklyReports}
                        onCheckedChange={(checked) => setNotifications((prev) => ({ ...prev, weeklyReports: checked }))}
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t("notifications.channelsTitle")}</CardTitle>
                    <CardDescription>{t("notifications.channelsDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("notifications.email")}</Label>
                        <p className="text-sm text-muted-foreground">{t("notifications.emailDesc")}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("notifications.desktop")}</Label>
                        <p className="text-sm text-muted-foreground">{t("notifications.desktopDesc")}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("notifications.mobilePush")}</Label>
                        <p className="text-sm text-muted-foreground">{t("notifications.mobilePushDesc")}</p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="privacy" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      {t("privacy.privacyData")}
                    </CardTitle>
                    <CardDescription>{t("privacy.description")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("privacy.activityTracking")}</Label>
                        <p className="text-sm text-muted-foreground">{t("privacy.activityTrackingDesc")}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("privacy.screenCapture")}</Label>
                        <p className="text-sm text-muted-foreground">{t("privacy.screenCaptureDesc")}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("privacy.keystrokeAnalytics")}</Label>
                        <p className="text-sm text-muted-foreground">{t("privacy.keystrokeAnalyticsDesc")}</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("privacy.usageAnalytics")}</Label>
                        <p className="text-sm text-muted-foreground">{t("privacy.usageAnalyticsDesc")}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t("privacy.dataManagement")}</CardTitle>
                    <CardDescription>{t("privacy.dataManagementDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label>{t("privacy.dataRetention")}</Label>
                      <Select defaultValue="1year">
                        <SelectTrigger>
                          <SelectValue placeholder={t("privacy.selectRetention")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3months">{t("duration.3months")}</SelectItem>
                          <SelectItem value="6months">{t("duration.6months")}</SelectItem>
                          <SelectItem value="1year">{t("duration.1year")}</SelectItem>
                          <SelectItem value="2years">{t("duration.2years")}</SelectItem>
                          <SelectItem value="indefinite">{t("duration.indefinite")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline">{t("privacy.exportData")}</Button>
                      <Button variant="outline" className="text-destructive">
                        <AlertTriangle className="mr-2 h-4 w-4" />
                        {t("privacy.deleteAccount")}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="team" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      {t("team.teamSettings")}
                    </CardTitle>
                    <CardDescription>{t("team.teamSettingsDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="team-name">{t("team.teamName")}</Label>
                      <Input id="team-name" defaultValue="Development Team" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="default-project">{t("team.defaultProject")}</Label>
                      <Select defaultValue="devflow">
                        <SelectTrigger>
                          <SelectValue placeholder={t("team.selectDefaultProject")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="devflow">DevFlow Frontend</SelectItem>
                          <SelectItem value="api">API Integration</SelectItem>
                          <SelectItem value="docs">Documentation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("team.requireTimeTracking")}</Label>
                        <p className="text-sm text-muted-foreground">{t("team.requireTimeTrackingDesc")}</p>
                      </div>
                      <Switch />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{t("team.shareAnalytics")}</Label>
                        <p className="text-sm text-muted-foreground">{t("team.shareAnalyticsDesc")}</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>{t("team.teamMembers")}</CardTitle>
                    <CardDescription>{t("team.teamMembersDesc")}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between rounded-lg border p-4">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                            <span className="text-white font-medium">JD</span>
                          </div>
                          <div>
                            <p className="font-medium">John Doe</p>
                            <p className="text-sm text-muted-foreground">john.doe@example.com</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Select defaultValue="admin">
                            <SelectTrigger className="w-32">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admin">{t("team.role.admin")}</SelectItem>
                              <SelectItem value="member">{t("team.role.member")}</SelectItem>
                              <SelectItem value="viewer">{t("team.role.viewer")}</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button variant="outline" size="sm">
                            {t("team.remove")}
                          </Button>
                        </div>
                      </div>

                      <Button variant="outline" className="w-full">
                        <Plus className="mr-2 h-4 w-4" />
                        {t("team.inviteMember")}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  )
}
