import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { 
  useListOpenaiConversations, 
  useCreateOpenaiConversation, 
  useDeleteOpenaiConversation,
  getListOpenaiConversationsQueryKey 
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Sprout, Route, Library, Grid, MessageSquare, Plus, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import WeatherWidget from "@/components/layout/WeatherWidget";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { data: conversations, isLoading: isConversationsLoading } = useListOpenaiConversations();
  const createConversation = useCreateOpenaiConversation();
  const deleteConversation = useDeleteOpenaiConversation();

  const handleNewChat = () => {
    createConversation.mutate(
      { data: { title: "New Conversation" } },
      {
        onSuccess: (newConv) => {
          queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
          setLocation(`/?chatId=${newConv.id}`);
        }
      }
    );
  };

  const handleDeleteChat = (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm("Delete this conversation?")) {
      deleteConversation.mutate(
        { id },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
            if (location.includes(`chatId=${id}`)) {
              setLocation("/");
            }
          }
        }
      );
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-[100dvh] w-full">
        <Sidebar className="border-r border-border/50 bg-sidebar">
          <SidebarHeader className="p-4">
            <Link href="/" className="flex items-center gap-2 font-serif text-2xl font-bold text-primary">
              <Sprout className="w-8 h-8" />
              AgriBot
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={location === "/"}>
                      <Link href="/">
                        <MessageSquare />
                        <span>Chat</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={location === "/roadmap"}>
                      <Link href="/roadmap">
                        <Route />
                        <span>Roadmap</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={location === "/resources"}>
                      <Link href="/resources">
                        <Library />
                        <span>Resources</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={location === "/topics"}>
                      <Link href="/topics">
                        <Grid />
                        <span>Topics</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="flex justify-between items-center pr-2">
                Recent Chats
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="h-5 w-5" 
                  onClick={handleNewChat}
                  disabled={createConversation.isPending}
                >
                  <Plus className="w-3 h-3" />
                </Button>
              </SidebarGroupLabel>
              <SidebarGroupContent>
                {isConversationsLoading ? (
                  <div className="p-4 flex justify-center">
                    <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <SidebarMenu>
                    {conversations?.map((conv) => (
                      <SidebarMenuItem key={conv.id}>
                        <SidebarMenuButton asChild isActive={location.includes(`chatId=${conv.id}`)}>
                          <div className="flex items-center justify-between w-full group">
                            <Link href={`/?chatId=${conv.id}`} className="truncate flex-1">
                              {conv.title || `Chat ${conv.id}`}
                            </Link>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={(e) => handleDeleteChat(e, conv.id)}
                            >
                              <Trash2 className="w-3 h-3 text-muted-foreground hover:text-destructive" />
                            </Button>
                          </div>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                    {(!conversations || conversations.length === 0) && (
                      <div className="px-4 py-2 text-sm text-muted-foreground italic">
                        No conversations yet
                      </div>
                    )}
                  </SidebarMenu>
                )}
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="p-0">
            <WeatherWidget />
          </SidebarFooter>
        </Sidebar>
        <main className="flex-1 flex flex-col min-w-0 bg-background">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
