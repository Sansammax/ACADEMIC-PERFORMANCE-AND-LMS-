import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
<<<<<<< HEAD
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from "recharts";
import { Activity, BookOpen, CheckCircle, TrendingUp, Award, Trophy, Star, Target, Crown } from "lucide-react";
=======
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Activity, BookOpen, CheckCircle, TrendingUp } from "lucide-react";
>>>>>>> friend/main
import { toast } from "sonner";

const API_URL = 'http://localhost:5000';
const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('token')}`
});

<<<<<<< HEAD
// Gamification Logic
const calculateLevel = (cgpa: number | string) => {
    const score = typeof cgpa === 'string' ? parseFloat(cgpa) : cgpa;
    if (isNaN(score)) return { name: "Bronze Starter", min: 0, max: 6, color: "text-amber-600", bg: "bg-amber-600/20", icon: Star };
    if (score >= 9.0) return { name: "Diamond Scholar", min: 9.0, max: 10, color: "text-blue-400", bg: "bg-blue-400/20", icon: Crown };
    if (score >= 8.0) return { name: "Platinum Achiever", min: 8.0, max: 9.0, color: "text-slate-300", bg: "bg-slate-300/20", icon: Trophy };
    if (score >= 7.0) return { name: "Gold Student", min: 7.0, max: 8.0, color: "text-yellow-400", bg: "bg-yellow-400/20", icon: Award };
    if (score >= 6.0) return { name: "Silver Learner", min: 6.0, max: 7.0, color: "text-gray-400", bg: "bg-gray-400/20", icon: Target };
    return { name: "Bronze Starter", min: 0, max: 6.0, color: "text-amber-600", bg: "bg-amber-600/20", icon: Star };
};

=======
>>>>>>> friend/main
export default function StudentHomeView() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [marksData, setMarksData] = useState([]);
    const [attendanceData, setAttendanceData] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
<<<<<<< HEAD
=======
                // Fetch Overview
>>>>>>> friend/main
                const overviewRes = await fetch(`${API_URL}/student/dashboard`, { headers: getAuthHeaders() });
                if (overviewRes.status === 401 || overviewRes.status === 403) {
                    toast.error("Session expired or unauthorized role. Redirecting to login...");
                    setTimeout(() => window.location.href = '/login', 2000);
                    return;
                }
                if (overviewRes.ok) {
                    const data = await overviewRes.json();
                    setStats(data.stats);
                }

<<<<<<< HEAD
                const attRes = await fetch(`${API_URL}/student/attendance`, { headers: getAuthHeaders() });
                if (attRes.ok) {
                    const attList = await attRes.json();
=======
                // Fetch Attendance for Graph
                const attRes = await fetch(`${API_URL}/student/attendance`, { headers: getAuthHeaders() });
                if (attRes.ok) {
                    const attList = await attRes.json();
                    // Process attendance per course
>>>>>>> friend/main
                    const courseAtt: any = {};
                    attList.forEach((record: any) => {
                        if (!courseAtt[record.subject_name]) {
                            courseAtt[record.subject_name] = { present: 0, total: 0 };
                        }
                        courseAtt[record.subject_name].total += 1;
<<<<<<< HEAD
                        if (record.status === 'Present') courseAtt[record.subject_name].present += 1;
=======
                        if (record.status === 'Present') {
                            courseAtt[record.subject_name].present += 1;
                        }
>>>>>>> friend/main
                    });
                    const attGraph = Object.keys(courseAtt).map(subject => ({
                        subject,
                        percentage: Math.round((courseAtt[subject].present / courseAtt[subject].total) * 100)
                    }));
<<<<<<< HEAD
                    setAttendanceData(attGraph as any);
                }

=======
                    setAttendanceData(attGraph);
                }

                // Fetch Marks for Dashboard
>>>>>>> friend/main
                const marksRes = await fetch(`${API_URL}/student/marks`, { headers: getAuthHeaders() });
                if (marksRes.ok) {
                    const marksList = await marksRes.json();
                    const marksGraph = marksList.map((m: any) => ({
                        exam: `${m.exam_type} - ${m.subject_code}`,
                        score: Math.round((m.marks_obtained / m.max_marks) * 100)
                    }));
<<<<<<< HEAD
                    setMarksData(marksGraph as any);
                }
=======
                    setMarksData(marksGraph);
                }

>>>>>>> friend/main
            } catch (error) {
                console.error("Dashboard fetch error:", error);
                toast.error("Failed to load dashboard data");
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

<<<<<<< HEAD
    if (loading) return (
        <div className="flex h-[80vh] items-center justify-center">
            <div className="relative w-24 h-24">
                <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin"></div>
                <div className="absolute inset-2 rounded-full border-r-2 border-secondary animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                <div className="absolute inset-4 rounded-full border-b-2 border-accent animate-spin" style={{ animationDuration: '2s' }}></div>
            </div>
        </div>
    );

    const levelInfo = calculateLevel(stats?.cgpa || 0);
    const scoreVal = typeof stats?.cgpa === 'string' ? parseFloat(stats?.cgpa) : (stats?.cgpa || 0);
    const progressPercent = Math.min(100, Math.max(0, ((scoreVal - levelInfo.min) / (levelInfo.max - levelInfo.min)) * 100));

    return (
        <div className="space-y-8 animate-fade-in pb-10">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 animate-slide-up">
                <div>
                    <h1 className="text-4xl font-extrabold tracking-tight gradient-text mb-2">Welcome Back!</h1>
                    <p className="text-muted-foreground text-lg">Here's your academic performance overview.</p>
                </div>

                {/* Gamification Badge */}
                <div className={`glass-card px-6 py-3 flex items-center gap-4 glow-effect ${levelInfo.color}`}>
                    <div className={`p-3 rounded-xl ${levelInfo.bg} animate-pulse-glow`}>
                        <levelInfo.icon className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Current Status</p>
                        <h3 className="text-xl font-bold">{levelInfo.name}</h3>
                    </div>
                </div>
            </div>

            {/* Top Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <Card className="glass-card overflow-hidden relative group hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                                <Activity className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-semibold px-2 py-1 bg-blue-500/10 text-blue-400 rounded-full">Overall</span>
                        </div>
                        <p className="text-sm text-muted-foreground font-medium mb-1">Attendance Rate</p>
                        <h3 className="text-3xl font-bold">{stats?.attendance || 0}%</h3>
                    </CardContent>
                </Card>

                <Card className="glass-card overflow-hidden relative group hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-semibold px-2 py-1 bg-emerald-500/10 text-emerald-400 rounded-full">Estimated</span>
                        </div>
                        <p className="text-sm text-muted-foreground font-medium mb-1">Current CGPA</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-3xl font-bold">{stats?.cgpa || 'N/A'}</h3>
                            {stats?.cgpa && <span className="text-sm text-emerald-400">/ 10</span>}
                        </div>
                    </CardContent>
                </Card>

                <Card className="glass-card overflow-hidden relative group hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
                                <BookOpen className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground font-medium mb-1">Active Courses</p>
                        <h3 className="text-3xl font-bold">Enrolled</h3>
                    </CardContent>
                </Card>

                <Card className="glass-card overflow-hidden relative group hover:-translate-y-1 transition-all duration-300">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl">
                                <CheckCircle className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-sm text-muted-foreground font-medium mb-1">Status</p>
                        <h3 className="text-xl font-bold mt-2">Up to Date</h3>
=======
    if (loading) return <div className="text-center py-10">Loading dashboard...</div>;

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold">Dashboard Overview</h2>

            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-6 flex items-center space-x-4">
                        <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                            <Activity className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Overall Attendance</p>
                            <h3 className="text-2xl font-bold">{stats?.attendance || 0}%</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center space-x-4">
                        <div className="p-3 bg-green-100 text-green-600 rounded-full">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Estimated CGPA</p>
                            <h3 className="text-2xl font-bold">{stats?.cgpa || 'N/A'}</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center space-x-4">
                        <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
                            <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Active Courses</p>
                            <h3 className="text-2xl font-bold">Real time</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-6 flex items-center space-x-4">
                        <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                            <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Pending Tasks</p>
                            <h3 className="text-2xl font-bold">Check Assignments</h3>
                        </div>
>>>>>>> friend/main
                    </CardContent>
                </Card>
            </div>

<<<<<<< HEAD
            {/* Gamification Progress */}
            <Card className="glass-card p-0 overflow-hidden animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <div className="card-gradient animate-gradient p-8 text-white relative">
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                        <div className="flex-1 w-full">
                            <div className="flex justify-between items-end mb-2">
                                <div>
                                    <p className="text-white/80 font-medium mb-1">Journey to Next Rank</p>
                                    <h3 className="text-2xl font-bold flex items-center gap-2">
                                        <levelInfo.icon className={`w-6 h-6 ${levelInfo.color}`} />
                                        {levelInfo.name} Tier
                                    </h3>
                                </div>
                                <span className="font-bold text-lg">{Math.round(progressPercent)}% to max</span>
                            </div>
                            <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden backdrop-blur-sm">
                                <div
                                    className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-1000 ease-out"
                                    style={{ width: `${progressPercent || 0}%` }}
                                />
                            </div>
                            <div className="flex justify-between text-xs font-medium text-white/60 mt-2">
                                <span>{levelInfo.min} CGPA</span>
                                <span>{levelInfo.max} CGPA</span>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
                <Card className="glass-card border-none shadow-none bg-background/40">
                    <CardHeader className="border-b border-border/50 pb-4">
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold">
                            <Activity className="w-5 h-5 text-blue-500" />
                            Attendance per Course
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 h-[350px]">
                        {attendanceData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={attendanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.2} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" opacity={0.3} />
                                    <XAxis dataKey="subject" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis domain={[0, 100]} stroke="#666" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                                    <RechartsTooltip
                                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                                        cursor={{ fill: 'hsl(var(--primary)/0.1)' }}
                                    />
                                    <Bar dataKey="percentage" fill="url(#colorAtt)" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3">
                                <Activity className="w-12 h-12 opacity-20" />
                                <p>No attendance data recorded yet</p>
                            </div>
=======
            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Attendance per Course</CardTitle>
                    </CardHeader>
                    <CardContent className="h-80">
                        {attendanceData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={attendanceData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="subject" />
                                    <YAxis domain={[0, 100]} />
                                    <RechartsTooltip />
                                    <Bar dataKey="percentage" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-400">No attendance data</div>
>>>>>>> friend/main
                        )}
                    </CardContent>
                </Card>

<<<<<<< HEAD
                <Card className="glass-card border-none shadow-none bg-background/40">
                    <CardHeader className="border-b border-border/50 pb-4">
                        <CardTitle className="flex items-center gap-2 text-xl font-semibold">
                            <TrendingUp className="w-5 h-5 text-emerald-500" />
                            Marks Progression (%)
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6 h-[350px]">
                        {marksData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={marksData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" opacity={0.3} />
                                    <XAxis dataKey="exam" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis domain={[0, 100]} stroke="#666" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `${val}%`} />
                                    <RechartsTooltip
                                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                                    />
                                    <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={3} fill="url(#colorScore)" activeDot={{ r: 6, fill: "#10b981", stroke: "#fff", strokeWidth: 2 }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full text-muted-foreground gap-3">
                                <TrendingUp className="w-12 h-12 opacity-20" />
                                <p>No examination marks available</p>
                            </div>
=======
                <Card>
                    <CardHeader>
                        <CardTitle>Marks Progression (%)</CardTitle>
                    </CardHeader>
                    <CardContent className="h-80">
                        {marksData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={marksData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="exam" />
                                    <YAxis domain={[0, 100]} />
                                    <RechartsTooltip />
                                    <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-400">No marks data</div>
>>>>>>> friend/main
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
