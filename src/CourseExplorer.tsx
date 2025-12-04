import { useState, useEffect } from 'react';
import { Search, ChevronRight, CheckCircle, Circle, Book, Users, Menu, X } from 'lucide-react';
import { COURSES_DATA } from '../constants/coursesData';
import { USERS_DATA } from '../constants/userData';
import type { Course, Topic, Subtopic, User } from '../types/types';



export interface MarkdownRendererProps {
    content: string;
}

function MarkdownRenderer({ content }: MarkdownRendererProps) {
    const renderMarkdown = (text: string): string => {
        let html = text
            // Headers
            .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
            .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-6 mb-3">$1</h2>')
            .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-8 mb-4">$1</h1>')
            // Bold and italic
            .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            // Code blocks
            .replace(/```(\w+)?\n([\s\S]+?)```/g, '<pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto my-4"><code>$2</code></pre>')
            // Inline code
            .replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-pink-600">$1</code>')
            // Blockquotes
            .replace(/^> (.+$)/gim, '<blockquote class="border-l-4 border-blue-500 pl-4 italic my-4 text-gray-600">$1</blockquote>')
            // Lists
            .replace(/^\- (.+$)/gim, '<li class="ml-4">$1</li>')
            // Paragraphs
            .replace(/\n\n/g, '</p><p class="mb-4">');

        return `<div class="prose max-w-none"><p class="mb-4">${html}</p></div>`;
    };

    return (
        <div
            className="markdown-content"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
        />
    );
}

export default function CourseExplorer() {
    const [courses] = useState<Course[]>(COURSES_DATA as unknown as Course[]);
    const [users] = useState<User[]>(USERS_DATA as unknown as User[]);
    const [selectedView, setSelectedView] = useState<'courses' | 'admin'>('courses');
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
    const [selectedSubtopic, setSelectedSubtopic] = useState<Subtopic | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [completedSubtopics, setCompletedSubtopics] = useState<Record<string, boolean>>({});
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

    // Load completion state from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('courseProgress');
        if (saved) {
            try {
                setCompletedSubtopics(JSON.parse(saved) as Record<string, boolean>);
            } catch (error) {
                console.error('Error parsing saved progress:', error);
            }
        }
    }, []);

    // Save completion state to localStorage
    useEffect(() => {
        localStorage.setItem('courseProgress', JSON.stringify(completedSubtopics));
    }, [completedSubtopics]);

    const toggleSubtopicComplete = (subtopicId: string): void => {
        setCompletedSubtopics(prev => ({
            ...prev,
            [subtopicId]: !prev[subtopicId]
        }));
    };

    const calculateProgress = (course: Course): number => {
        const allSubtopics = course.topics.flatMap(t => t.subtopics);
        const completed = allSubtopics.filter(s => completedSubtopics[s.id]).length;
        return allSubtopics.length > 0 ? Math.round((completed / allSubtopics.length) * 100) : 0;
    };

    const calculateTopicProgress = (topic: Topic): number => {
        const completed = topic.subtopics.filter(s => completedSubtopics[s.id]).length;
        return topic.subtopics.length > 0 ? Math.round((completed / topic.subtopics.length) * 100) : 0;
    };

    const filteredCourses = courses.filter(course =>
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.topics.some(topic => topic.title.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Mobile menu button */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
                aria-label="Toggle menu"
            >
                {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar */}
            <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-80 bg-white border-r border-gray-200 overflow-y-auto transition-transform duration-300`}>
                <div className="p-6">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">Course Explorer</h1>

                    {/* View tabs */}
                    <div className="flex gap-2 mb-6">
                        <button
                            onClick={() => setSelectedView('courses')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${selectedView === 'courses'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            aria-label="Courses view"
                        >
                            <Book size={18} />
                            Courses
                        </button>
                        <button
                            onClick={() => setSelectedView('admin')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${selectedView === 'admin'
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            aria-label="Admin view"
                        >
                            <Users size={18} />
                            Admin
                        </button>
                    </div>

                    {selectedView === 'courses' ? (
                        <>
                            {/* Search */}
                            <div className="relative mb-6">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search courses or topics..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    aria-label="Search courses"
                                />
                            </div>

                            {/* Course list */}
                            <nav aria-label="Course navigation">
                                {filteredCourses.length === 0 ? (
                                    <div className="text-center py-8 text-gray-500">
                                        No courses found
                                    </div>
                                ) : (
                                    filteredCourses.map(course => (
                                        <div key={course.id} className="mb-4">
                                            <button
                                                onClick={() => {
                                                    setSelectedCourse(selectedCourse?.id === course.id ? null : course);
                                                    setSelectedTopic(null);
                                                    setSelectedSubtopic(null);
                                                }}
                                                className="w-full text-left p-3 rounded-lg hover:bg-gray-100 transition-colors"
                                            >
                                                <div className="font-semibold text-gray-900">{course.title}</div>
                                                <div className="text-sm text-gray-500 mt-1">{course.subtitle}</div>
                                                <div className="flex items-center gap-2 mt-2">
                                                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                                                        <div
                                                            className="bg-green-500 h-2 rounded-full transition-all"
                                                            style={{ width: `${calculateProgress(course)}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-xs text-gray-600">{calculateProgress(course)}%</span>
                                                </div>
                                            </button>

                                            {selectedCourse?.id === course.id && (
                                                <div className="ml-4 mt-2 space-y-2">
                                                    {course.topics.map(topic => (
                                                        <div key={topic.id}>
                                                            <button
                                                                onClick={() => {
                                                                    setSelectedTopic(selectedTopic?.id === topic.id ? null : topic);
                                                                    setSelectedSubtopic(null);
                                                                }}
                                                                className="w-full text-left p-2 rounded hover:bg-gray-50 transition-colors"
                                                            >
                                                                <div className="flex items-center justify-between">
                                                                    <span className="text-sm font-medium text-gray-700">{topic.title}</span>
                                                                    <span className="text-xs text-gray-500">{calculateTopicProgress(topic)}%</span>
                                                                </div>
                                                            </button>

                                                            {selectedTopic?.id === topic.id && (
                                                                <div className="ml-4 mt-1 space-y-1">
                                                                    {topic.subtopics.map(subtopic => (
                                                                        <button
                                                                            key={subtopic.id}
                                                                            onClick={() => setSelectedSubtopic(subtopic)}
                                                                            className={`w-full text-left p-2 rounded text-sm transition-colors flex items-center gap-2 ${selectedSubtopic?.id === subtopic.id
                                                                                ? 'bg-blue-50 text-blue-700'
                                                                                : 'text-gray-600 hover:bg-gray-50'
                                                                                }`}
                                                                        >
                                                                            {completedSubtopics[subtopic.id] ? (
                                                                                <CheckCircle size={16} className="text-green-500 shrink-0" />
                                                                            ) : (
                                                                                <Circle size={16} className="text-gray-400 shrink-0" />
                                                                            )}
                                                                            <span>{subtopic.title}</span>
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))
                                )}
                            </nav>
                        </>
                    ) : (
                        /* Admin view */
                        <div>
                            <h2 className="text-lg font-semibold mb-4">Users</h2>
                            {users.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    No users found
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {users.map(user => (
                                        <div key={user.id} className="p-4 bg-gray-50 rounded-lg">
                                            <div className="font-medium text-gray-900">{user.name}</div>
                                            <div className="text-sm text-gray-600 mt-1">{user.email}</div>
                                            <div className="text-xs text-gray-500 mt-2 inline-block px-2 py-1 bg-white rounded">
                                                {user.role}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Main content */}
            <main className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto p-6 lg:p-8">
                    {selectedView === 'courses' ? (
                        selectedSubtopic ? (
                            <>
                                {/* Breadcrumbs */}
                                <nav className="flex items-center gap-2 text-sm text-gray-600 mb-6" aria-label="Breadcrumb">
                                    <button onClick={() => { setSelectedSubtopic(null); setSelectedTopic(null); }} className="hover:text-gray-900">
                                        {selectedCourse?.title}
                                    </button>
                                    <ChevronRight size={16} />
                                    <button onClick={() => setSelectedSubtopic(null)} className="hover:text-gray-900">
                                        {selectedTopic?.title}
                                    </button>
                                    <ChevronRight size={16} />
                                    <span className="text-gray-900 font-medium">{selectedSubtopic.title}</span>
                                </nav>

                                {/* Content */}
                                <div className="bg-white rounded-xl shadow-sm p-8">
                                    <div className="flex items-start justify-between mb-6">
                                        <h1 className="text-3xl font-bold text-gray-900">{selectedSubtopic.title}</h1>
                                        <button
                                            onClick={() => toggleSubtopicComplete(selectedSubtopic.id)}
                                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${completedSubtopics[selectedSubtopic.id]
                                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                            aria-label={completedSubtopics[selectedSubtopic.id] ? 'Mark as incomplete' : 'Mark as complete'}
                                        >
                                            {completedSubtopics[selectedSubtopic.id] ? (
                                                <>
                                                    <CheckCircle size={18} />
                                                    Completed
                                                </>
                                            ) : (
                                                <>
                                                    <Circle size={18} />
                                                    Mark Complete
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    <MarkdownRenderer content={selectedSubtopic.content} />
                                </div>
                            </>
                        ) : (
                            <div className="text-center py-20">
                                <Book size={48} className="mx-auto text-gray-400 mb-4" />
                                <h2 className="text-2xl font-semibold text-gray-700 mb-2">
                                    Select a subtopic to begin learning
                                </h2>
                                <p className="text-gray-500">
                                    Choose a course, topic, and subtopic from the sidebar to view content
                                </p>
                            </div>
                        )
                    ) : (
                        <div className="bg-white rounded-xl shadow-sm p-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-6">Admin Dashboard</h1>
                            <p className="text-gray-600 mb-6">
                                Read-only view of registered users in the system.
                            </p>

                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Name
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Email
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                Role
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {users.map((user: User) => (
                                            <tr key={user.id}>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                    {user.name}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                    {user.email}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                                                        {user.role}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </main>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
                    onClick={() => setSidebarOpen(false)}
                />
            )}
        </div>
    );
}