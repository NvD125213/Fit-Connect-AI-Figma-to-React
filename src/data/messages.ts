/** Dữ liệu demo cho luồng Chat (từ Figma MCP màn danh sách). */

const ASSETS = {
  avatar1:
    "https://www.figma.com/api/mcp/asset/13121df9-3830-47a3-8a7b-4e85f9d4eb0b",
  avatar2:
    "https://www.figma.com/api/mcp/asset/0af79dc9-c44e-40ad-91ab-c8f11b0923dc",
  avatar3:
    "https://www.figma.com/api/mcp/asset/6f92cd0b-e6f6-46f9-ba02-59bba91b7d40",
  avatar4:
    "https://www.figma.com/api/mcp/asset/a7425b0c-829b-41cb-a75f-f08aced07873",
  avatar5:
    "https://www.figma.com/api/mcp/asset/73f3203b-f8fd-4976-8e07-68360064a354",
  avatar6:
    "https://www.figma.com/api/mcp/asset/c5dd6dff-7d45-45e0-83c6-9d9c53ed0a5b",
  avatar7:
    "https://www.figma.com/api/mcp/asset/af7ead8a-2700-4378-8843-f2f1174d84aa",
} as const;

export type Conversation = {
  id: string;
  name: string;
  meta: string;
  preview: string;
  time: string;
  avatar: string;
  unread: boolean;
};

export const CONVERSATIONS: readonly Conversation[] = [
  {
    id: "1",
    name: "Trần Phương Thảo",
    meta: "PT LinhNam Fitness",
    preview: "Hi, em sắp xếp được lịch tập cho...",
    time: "9:40 AM",
    avatar: ASSETS.avatar1,
    unread: true,
  },
  {
    id: "2",
    name: "Đỗ Tùng",
    meta: "Bạn tập tại LinhNam Fitness",
    preview: "Anh đang ở phòng tập rồi, đến...",
    time: "9:40 AM",
    avatar: ASSETS.avatar2,
    unread: true,
  },
  {
    id: "3",
    name: "LinhNam Fitness",
    meta: "LinhNam Fitness",
    preview: "Em nhận được rồi ah",
    time: "9:40 AM",
    avatar: ASSETS.avatar3,
    unread: false,
  },
  {
    id: "4",
    name: "Strong Fitness",
    meta: "Strong Fitness",
    preview: "Thôi mình đang kham khảo",
    time: "9:40 AM",
    avatar: ASSETS.avatar4,
    unread: false,
  },
  {
    id: "5",
    name: "Hoài An",
    meta: "PT Freelance Fitness",
    preview: "Dạ tập online liên hệ em ạ",
    time: "9:40 AM",
    avatar: ASSETS.avatar5,
    unread: false,
  },
  {
    id: "6",
    name: "Mai Anh",
    meta: "PT Girl Fitness",
    preview: "Dạ CLB dành riêng cho nữ ạ",
    time: "9:40 AM",
    avatar: ASSETS.avatar6,
    unread: false,
  },
  {
    id: "7",
    name: "Văn Huy",
    meta: "PT LinhNam Fitness",
    preview: "Hi, em sắp xếp được lịch tập cho...",
    time: "9:40 AM",
    avatar: ASSETS.avatar7,
    unread: false,
  },
] as const;

export function getConversationById(id: string | undefined) {
  if (!id) return undefined;
  return CONVERSATIONS.find((c) => c.id === id);
}
