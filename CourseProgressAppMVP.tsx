import React from 'react';
import { motion } from 'framer-motion';
import { Client, Course, CourseProgress } from './types';
import { Tab, Tabs } from 'shadcn-ui';
import { IconNotebook } from 'lucide-react';

const initialCourses: Course[] = [
    { id: 1, title: 'Basic Puppy Training', lessons: 5, completed: 0 },
    { id: 2, title: 'Advanced Puppy Training', lessons: 7, completed: 0 }
];

const initialClients: Client[] = [
    { id: 1, name: 'John Doe', courses: [initialCourses[0]] },
    { id: 2, name: 'Jane Smith', courses: [initialCourses[1]] }
];

const CourseProgressAppMVP: React.FC = () => {
    const [activeTab, setActiveTab] = React.useState('dashboard');
    const [clients, setClients] = React.useState<Client[]>(initialClients);
    const [courses, setCourses] = React.useState<Course[]>(initialCourses);

    const toggleCompletion = (courseId: number) => {
        // Toggle lesson completion functionality
    };

    const addCoachNote = (clientId: number, note: string) => {
        // Functionality to add coach notes for a client
    };

    const getStatistics = () => {
        // Functionality to display course statistics
    };

    return (
        <div>
            <Tabs activeTab={activeTab} onChange={setActiveTab}>
                <Tab title="Dashboard" value="dashboard" />
                <Tab title="Courses" value="courses" />
                <Tab title="Clients" value="clients" />
            </Tabs>
            <motion.div>
                {activeTab === 'dashboard' && <h2>Dashboard</h2>}
                {activeTab === 'courses' && <h2>Courses</h2>}
                {activeTab === 'clients' && <h2>Clients</h2>}
            </motion.div>
        </div>
    );
};

export default CourseProgressAppMVP;