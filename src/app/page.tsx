"use client";

import React, { useState, useRef, useEffect } from 'react';
import styles from './page.module.css';

type Task = {
  id: string;
  user: 'Host' | 'Guest';
  startHour: number; // 0-23
  duration: number; // in hours
  title: string;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', user: 'Host', startHour: 9, duration: 2, title: 'Deep Work' },
    { id: '2', user: 'Guest', startHour: 10, duration: 1, title: 'Sync Call' },
  ]);

  const gridRef = useRef<HTMLDivElement>(null);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  // Scroll to 8 AM by default
  useEffect(() => {
    if (gridRef.current) {
      const eightAmOffset = 8 * 80; // 8 hours * 80px min-height
      gridRef.current.scrollTop = eightAmOffset;
    }
  }, []);

  const handleSlotClick = (user: 'Host' | 'Guest', hour: number) => {
    // Check if slot is taken
    const isTaken = tasks.some(t => t.user === user && t.startHour <= hour && t.startHour + t.duration > hour);
    if (isTaken) return;

    const title = prompt("Enter task title:") || "New Task";
    if (title) {
      setTasks(prev => [...prev, {
        id: Math.random().toString(),
        user,
        startHour: hour,
        duration: 1,
        title
      }]);
    }
  };

  const removeTask = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <h1>DuoSync</h1>
          <span className={styles.badge}>MVP Mode</span>
        </div>
        <div className={styles.actions}>
          <button className="btn btn-secondary">Invite Guest</button>
          <button className="btn btn-primary">Sync Calendar</button>
        </div>
      </header>

      <div className={`glass-panel animate-fade-in ${styles.calendarContainer}`}>
        <div className={styles.calendarHeader}>
          <div className={styles.timeColHeader}>Time</div>
          <div className={styles.userColHeader}>
            <div className={styles.avatarHost}>H</div>
            Host (You)
          </div>
          <div className={styles.userColHeader}>
            <div className={styles.avatarGuest}>G</div>
            Guest
          </div>
        </div>

        <div className={styles.calendarGrid} ref={gridRef}>
          {hours.map(hour => (
            <div key={hour} className={styles.hourRow}>
              <div className={styles.timeLabel}>
                {hour === 0 ? '12 AM' : hour < 12 ? `${hour} AM` : hour === 12 ? '12 PM' : `${hour - 12} PM`}
              </div>
              
              {/* Host Column */}
              <div 
                className={styles.slot} 
                onClick={() => handleSlotClick('Host', hour)}
              >
                {tasks.filter(t => t.user === 'Host' && t.startHour === hour).map(task => (
                  <div key={task.id} className={`${styles.taskBlock} ${styles.taskHost}`} style={{ height: `calc(${task.duration * 100}% - 8px)` }}>
                    <span className={styles.taskTitle}>{task.title}</span>
                    <button className={styles.deleteBtn} onClick={(e) => removeTask(task.id, e)}>×</button>
                  </div>
                ))}
              </div>

              {/* Guest Column */}
              <div 
                className={styles.slot}
                onClick={() => handleSlotClick('Guest', hour)}
              >
                {tasks.filter(t => t.user === 'Guest' && t.startHour === hour).map(task => (
                  <div key={task.id} className={`${styles.taskBlock} ${styles.taskGuest}`} style={{ height: `calc(${task.duration * 100}% - 8px)` }}>
                    <span className={styles.taskTitle}>{task.title}</span>
                    <button className={styles.deleteBtn} onClick={(e) => removeTask(task.id, e)}>×</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
