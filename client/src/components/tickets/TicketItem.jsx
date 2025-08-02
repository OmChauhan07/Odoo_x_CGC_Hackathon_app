// client/src/components/tickets/TicketItem.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const TicketItem = ({ ticket }) => {
  // Status button styling is now uniform white

  return (
    <Link to={`/ticket/${ticket._id}`} className="block">
      <div className="bg-gray-800 p-4 rounded-lg shadow-md hover:bg-gray-700 transition-colors duration-200 cursor-pointer">
        <div className="flex justify-between items-center">
          <div className="flex-grow">
            <p className="text-sm text-gray-400">
              {new Date(ticket.createdAt).toLocaleString('en-US')}
            </p>
            <h3 className="text-xl font-bold text-white mt-1">{ticket.subject}</h3>
            <p className="text-sm text-gray-300 mt-1">Category: {ticket.category}</p>
          </div>
          <div className="flex items-center ml-4">
            <div
              className={`text-sm font-semibold bg-white text-gray-900 px-4 py-1.5 rounded-full shadow-md hover:bg-gray-100 transition-colors duration-200`}
            >
              {ticket.status}
            </div>
          </div>
        </div>
        <div className="mt-3">
          <span className="text-indigo-400 hover:text-indigo-300 text-sm font-medium">
            Click to view details →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default TicketItem;