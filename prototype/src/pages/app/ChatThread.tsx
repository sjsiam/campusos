import { useParams } from "react-router-dom";
import { ChatScreen } from "../../components/chat/ChatScreen";

export default function ChatThread() {
  const { id } = useParams();
  return <ChatScreen selectedId={id} />;
}
