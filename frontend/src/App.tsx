// App.tsx - the whole page: board on the left, sidebar on the right, sharing one socket
import { Box } from '@mui/material';
import PageHeader from './components/PageHeader';
import BoardColumn from './components/board/BoardColumn';
import Sidebar from './components/sidebar/Sidebar';
import { useGameSocket } from './hooks/useGameSocket';

export default function App() {
  const socket = useGameSocket();

  return (
    <Box sx={{ maxWidth: 1080, mx: 'auto', px: '22px', pb: 6 }}>
      <PageHeader />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '48px', alignItems: 'stretch' }}>
        <BoardColumn socket={socket} />
        <Sidebar socket={socket} />
      </Box>
    </Box>
  );
}