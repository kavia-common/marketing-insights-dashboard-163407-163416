import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import ConnectionsModal from '../modals/ConnectionsModal';

export default function Layout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="layout">
      <Sidebar />
      <div>
        <Topbar onOpenConnections={() => setOpen(true)} />
        <div className="content">
          <Outlet />
        </div>
      </div>
      {open && <ConnectionsModal onClose={() => setOpen(false)} />}
    </div>
  );
}
