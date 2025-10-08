"use client"

import { useState } from "react"
import { groups, type Group } from "@/lib/store"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Plus, Users } from "lucide-react"
import Image from "next/image"
import { useAuth } from "@/components/auth-provider"

export default function GroupsPage() {
  const { user } = useAuth()
  const [groupName, setGroupName] = useState("")
  const [groupImage, setGroupImage] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [membersModal, setMembersModal] = useState<Group | null>(null)
  const { toast } = useToast()

  const handleCreateGroup = () => {
    if (!groupName.trim()) {
      toast({ title: "Group Name Required", description: "Please enter a group name.", variant: "destructive" })
      return
    }
    const newGroup = {
      id: `group-${Date.now()}`,
      name: groupName,
      imageUrl: groupImage || `/placeholder.svg?height=200&width=200&query=group icon ${groupName}`,
      members: user ? [user.id] : [],
      createdAt: new Date(),
    }
    groups.push(newGroup)
    toast({ title: "Group Created", description: `"${groupName}" has been created successfully.` })
    setGroupName("")
    setGroupImage("")
    setDialogOpen(false)
  }

  const handleJoinGroup = (groupId: string) => {
    if (!user) return
    const group = groups.find((g) => g.id === groupId)
    if (!group) return
    if (group.members.includes(user.id)) {
      toast({
        title: "Already a Member",
        description: "You are already a member of this group.",
        variant: "destructive",
      })
      return
    }
    if (group.members.length >= 6) {
      toast({
        title: "Group Full",
        description: "This group has reached the maximum of 6 members.",
        variant: "destructive",
      })
      return
    }
    group.members.push(user.id)
    toast({ title: "Joined Group", description: `You have joined "${group.name}".` })
  }

  const groupIsActive = (g: Group) => g.members.length >= 3

  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2 text-balance">Book Groups</h1>
            <p className="text-muted-foreground leading-relaxed">
              Create or join groups to borrow books together. Groups must have 3-6 members to become active and able to
              borrow.
            </p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="w-4 h-4" />
                Create Group
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Group</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="groupName">Group Name</Label>
                  <Input
                    id="groupName"
                    placeholder="Enter group name"
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="groupImage">Group Image URL (Optional)</Label>
                  <Input
                    id="groupImage"
                    placeholder="Enter image URL"
                    value={groupImage}
                    onChange={(e) => setGroupImage(e.target.value)}
                  />
                </div>
                <Button onClick={handleCreateGroup} className="w-full">
                  Create Group
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {groups.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="w-16 h-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Groups Yet</h3>
              <p className="text-sm text-muted-foreground text-center mb-4">
                Create a group to borrow books with friends
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groups.map((group) => {
              const isMember = user ? group.members.includes(user.id) : false
              const active = groupIsActive(group)
              return (
                <Card key={group.id}>
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-full overflow-hidden bg-muted">
                        <Image
                          src={group.imageUrl || "/placeholder.svg"}
                          alt={group.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-balance">{group.name}</CardTitle>
                        <p className="text-xs">
                          <span className={active ? "text-emerald-600" : "text-amber-600"}>
                            {active ? "Active" : "Inactive"}
                          </span>
                          <span className="text-muted-foreground">
                            {" "}
                            • {group.members.length} {group.members.length === 1 ? "member" : "members"}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between gap-2">
                    <Button variant="outline" size="sm" onClick={() => setMembersModal(group)}>
                      View Members
                    </Button>
                    {isMember ? (
                      <Button variant="secondary" size="sm" disabled>
                        Member
                      </Button>
                    ) : (
                      <Button size="sm" onClick={() => handleJoinGroup(group.id)} disabled={group.members.length >= 6}>
                        {group.members.length >= 6 ? "Full" : "Join"}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        <Dialog open={!!membersModal} onOpenChange={(o) => !o && setMembersModal(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Group Members{membersModal ? ` — ${membersModal.name}` : ""}</DialogTitle>
            </DialogHeader>
            <div className="space-y-2">
              {membersModal?.members.length ? (
                membersModal.members.map((mId) => (
                  <div key={mId} className="text-sm">
                    • {mId === user?.id ? "You" : mId}
                  </div>
                ))
              ) : (
                <div className="text-sm text-muted-foreground">No members</div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </main>
    </>
  )
}
