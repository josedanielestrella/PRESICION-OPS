import { Api } from "@/shared/global/Global";
import { handleAxiosError } from "@/shared/utils/axios-error.util";

export class DashboardService {
  // Dashboard
  static async getDashboard(mode: string) {
    try {
      const { data } = await Api.get(`/users/dashboard?mode=${mode}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Tasks
  static async getTasks(params?: Record<string, string>) {
    try {
      const query = params ? `?${new URLSearchParams(params).toString()}` : "";
      const { data } = await Api.get(`/tasks${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async createTask(task: any) {
    try {
      const { data } = await Api.post("/tasks", task);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateTask(id: string, task: any) {
    try {
      const { data } = await Api.patch(`/tasks/${id}`, task);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteTask(id: string) {
    try {
      const { data } = await Api.delete(`/tasks/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Projects
  static async getProjects(params?: Record<string, string>) {
    try {
      const query = params ? `?${new URLSearchParams(params).toString()}` : "";
      const { data } = await Api.get(`/projects${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async getProject(id: string) {
    try {
      const { data } = await Api.get(`/projects/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async createProject(project: any) {
    try {
      const { data } = await Api.post("/projects", project);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateProject(id: string, project: any) {
    try {
      const { data } = await Api.patch(`/projects/${id}`, project);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteProject(id: string) {
    try {
      const { data } = await Api.delete(`/projects/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Clients
  static async getClients(search?: string) {
    try {
      const query = search ? `?search=${search}` : "";
      const { data } = await Api.get(`/clients${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async getClient(id: string) {
    try {
      const { data } = await Api.get(`/clients/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async createClient(client: any) {
    try {
      const { data } = await Api.post("/clients", client);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateClient(id: string, client: any) {
    try {
      const { data } = await Api.patch(`/clients/${id}`, client);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteClient(id: string) {
    try {
      const { data } = await Api.delete(`/clients/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Notes
  static async getNotes(params?: Record<string, string>) {
    try {
      const query = params ? `?${new URLSearchParams(params).toString()}` : "";
      const { data } = await Api.get(`/notes${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async createNote(note: any) {
    try {
      const { data } = await Api.post("/notes", note);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateNote(id: string, note: any) {
    try {
      const { data } = await Api.patch(`/notes/${id}`, note);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteNote(id: string) {
    try {
      const { data } = await Api.delete(`/notes/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Calendar
  static async getEvents(params?: Record<string, string>) {
    try {
      const query = params ? `?${new URLSearchParams(params).toString()}` : "";
      const { data } = await Api.get(`/calendar${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async createEvent(event: any) {
    try {
      const { data } = await Api.post("/calendar", event);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateEvent(id: string, event: any) {
    try {
      const { data } = await Api.patch(`/calendar/${id}`, event);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteEvent(id: string) {
    try {
      const { data } = await Api.delete(`/calendar/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Lists
  static async getLists(mode?: string) {
    try {
      const query = mode ? `?mode=${mode}` : "";
      const { data } = await Api.get(`/lists${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async createList(list: any) {
    try {
      const { data } = await Api.post("/lists", list);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateList(id: string, list: any) {
    try {
      const { data } = await Api.patch(`/lists/${id}`, list);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteList(id: string) {
    try {
      const { data } = await Api.delete(`/lists/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async addListItem(listId: string, item: any) {
    try {
      const { data } = await Api.post(`/lists/${listId}/items`, item);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateListItem(itemId: string, item: any) {
    try {
      const { data } = await Api.patch(`/lists/items/${itemId}`, item);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteListItem(itemId: string) {
    try {
      const { data } = await Api.delete(`/lists/items/${itemId}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Reminders
  static async getReminders(params?: Record<string, string>) {
    try {
      const query = params ? `?${new URLSearchParams(params).toString()}` : "";
      const { data } = await Api.get(`/reminders${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async createReminder(reminder: any) {
    try {
      const { data } = await Api.post("/reminders", reminder);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async markReminderRead(id: string) {
    try {
      const { data } = await Api.patch(`/reminders/${id}/read`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteReminder(id: string) {
    try {
      const { data } = await Api.delete(`/reminders/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Settings
  static async getSettings() {
    try {
      const { data } = await Api.get("/settings");
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateSettings(settings: any) {
    try {
      const { data } = await Api.patch("/settings", settings);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Profile
  static async updateProfile(profile: any) {
    try {
      const { data } = await Api.patch("/users/profile", profile);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Stripe
  static async createCheckout() {
    try {
      const { data } = await Api.post("/stripe/checkout");
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async openBillingPortal() {
    try {
      const { data } = await Api.post("/stripe/billing-portal");
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Customer Projects
  static async getCustomerProjects() {
    try {
      const { data } = await Api.get("/customer/projects");
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async getCustomerProject(id: string) {
    try {
      const { data } = await Api.get(`/customer/projects/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async createCustomerProject(project: any) {
    try {
      const { data } = await Api.post("/customer/projects", project);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateCustomerProject(id: string, project: any) {
    try {
      const { data } = await Api.patch(`/customer/projects/${id}`, project);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteCustomerProject(id: string) {
    try {
      const { data } = await Api.delete(`/customer/projects/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Customer Files
  static async uploadFile(formData: FormData) {
    try {
      const { data } = await Api.post("/customer/files", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async getCustomerFiles(params?: Record<string, string>) {
    try {
      const query = params ? `?${new URLSearchParams(params).toString()}` : "";
      const { data } = await Api.get(`/customer/files${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async getFileDownloadUrl(id: string) {
    try {
      const { data } = await Api.get(`/customer/files/${id}/download`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async deleteCustomerFile(id: string) {
    try {
      const { data } = await Api.delete(`/customer/files/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Team
  static async getTeamMembers() {
    try {
      const { data } = await Api.get("/team");
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async addTeamMember(member: any) {
    try {
      const { data } = await Api.post("/team", member);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async updateTeamMember(id: string, member: any) {
    try {
      const { data } = await Api.patch(`/team/${id}`, member);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async removeTeamMember(id: string) {
    try {
      const { data } = await Api.delete(`/team/${id}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async resetMemberPassword(id: string, password: string) {
    try {
      const { data } = await Api.post(`/team/${id}/reset-password`, { password });
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Notifications
  static async getNotifications(unreadOnly = false) {
    try {
      const query = unreadOnly ? "?unreadOnly=true" : "";
      const { data } = await Api.get(`/notifications${query}`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async getUnreadCount() {
    try {
      const { data } = await Api.get("/notifications/count");
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async markNotificationRead(id: string) {
    try {
      const { data } = await Api.patch(`/notifications/${id}/read`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async markAllNotificationsRead() {
    try {
      const { data } = await Api.patch("/notifications/read-all");
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  // Project Comments
  static async getProjectComments(projectId: string) {
    try {
      const { data } = await Api.get(`/customer/projects/${projectId}/comments`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async addProjectComment(projectId: string, formData: FormData) {
    try {
      const { data } = await Api.post(`/customer/projects/${projectId}/comments`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }

  static async getCommentFileUrl(commentId: string) {
    try {
      const { data } = await Api.get(`/customer/comments/${commentId}/file`);
      return data;
    } catch (error) {
      handleAxiosError(error);
    }
  }
}
