import { RouteDefinition } from '@/wayfinder';
import { LucideIcon } from 'lucide-react';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    url: string;
    icon?: LucideIcon | null;
    isActive?: boolean;
}

export interface LmsNotification {
    id: number;
    user_id: number;
    type: string;
    title: string;
    message: string | null;
    url: string | null;
    read_at: string | null;
    created_at: string;
    updated_at: string;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    notifications: {
        unread_count: number;
        list: LmsNotification[];
    };
    [key: string]: unknown;
}

export interface PaginationLink {
    url: string;
    label: string;
    active: boolean;
}

export interface Pagination<T> {
    current_page: number;
    data: T;
    first_page_url: string;
    from: number;
    last_page: number;
    last_page_url: string;
    links: PaginationLink[];
    next_page_url: string | null;
    path: string;
    per_page: number;
    prev_page_url: string | null;
    to: number;
    total: number;
}

export interface ColumnType {
    name: string;
    db_name: string;
}

export interface User {
    user_id: number;
    name: string;
    email: string;
    role: string;
    avatar?: string;
    email_verified_at: string | null;
    status: string;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
}

export interface Student {
    student_id: number;
    first_name: string;
    middle_name?: string | null;
    last_name: string;
    email: string;
    year_level: number;
    student_number: string;
    user_id: number;
    branch_id?: number | null;
    course_id?: number | null;
    user?: {
        user_id: number;
        status: string;
    };
    branch?: Branch | null;
    course?: Course | null;
    enrollment?: Pick<Enrollment, 'enrollment_id' | 'status' | 'enrolled_at' | 'dropped_at'> | null;
    created_at?: string;
    updated_at?: string;
}

export interface Instructor {
    instructor_id: number;
    first_name: string;
    last_name: string;
    email: string;
    branch_id?: number | null;
    department_id?: number | null;
    branch?: Branch | string | null;
    department?: Department | string | null;
    user_id: number;
    user?: {
        user_id: number;
        status: string;
    };
}

export interface ActionModalContentType {
    url: RouteDefinition<'delete'> | RouteDefinition<'patch'> | RouteDefinition<'post'>;
    message: string;
    action: string;
    data?: any;
    promptPassword?: boolean;
}

export interface ModalType {
    status: string;
    action: string;
    title: string;
    message: string;
}

export interface Branch {
    branch_id: number;
    name: string;
    address: string;
    contact: string;
    departments?: Department[];
    created_at?: string;
    updated_at?: string;
}

export interface Department {
    department_id: number;
    branch_id: number;
    name: string;
    description?: string | null;
    branch?: Branch;
    courses?: Course[];
    created_at?: string;
    updated_at?: string;
}

export interface Course {
    course_id: number;
    branch_id: number;
    department_id: number;
    name: string;
    code: string;
    created_at?: string;
    updated_at?: string;
    branch?: Branch;
    department?: Department;
}

export interface SchoolYear {
    school_year_id: number;
    start_year: number;
    end_year: number;
    is_active: boolean;
    academic_terms?: AcademicTerm[];
    created_at?: string | null;
    updated_at?: string | null;
}

export type AcademicTerm = {
    academic_term_id: number;
    school_year_id: number;
    code: 'first' | 'second' | 'summer' | string;
    name: string;
    starts_on: string;
    ends_on: string;
    is_active: boolean;
    school_year?: SchoolYear;
    terms_calendar?: AcademicTermCalendar[];
    created_at?: string | null;
    updated_at?: string | null;
};

export type AcademicTermCalendar = {
    academic_term_calendar_id: number;
    academic_term_id: number;
    term: string;
    starts_on: string;
    sort_order: number;
    created_at?: string | null;
    updated_at?: string | null;
};

export interface Subject {
    subject_id: number;
    course_id: number;
    name: string;
    code?: string | null;
    units?: number | null;
    semester: string;
    created_at?: string | null;
    updated_at?: string | null;
    course?: Course;
    instructor?: Instructor;
}

export type ScheduleEntry = {
    day: string;
    start: string;
    end: string;
};

export type Section = {
    section_id: number;
    course_id: number;
    subject_id: number;
    school_year_id?: number | null;
    instructor_id: number | null;
    code: string;
    schedule: string[] | string | null;
    meeting_url: string | null;
    meeting_starts_at: string | null;
    meeting_ends_at: string | null;
    max_students?: number;
    course?: Course;
    subject?: Subject;
    school_year?: SchoolYear;
    instructor?: Instructor;
    enrollments: Enrollment[];
};

export type LessonFile = {
    lesson_file_id: number;
    lesson_id: number;
    url: string;
    original_name: string;
    uploaded_by: number;
    created_at?: string | null;
    updated_at?: string | null;
};

export type Lesson = {
    lesson_id: number;
    section_id: number;
    subject_id?: number | null;
    instructor_id: number;
    term?: string | null;
    lesson_no?: number | null;
    title: string;
    description?: string | null;
    embed_code?: string | null;
    published_at?: string | null;
    files?: LessonFile[];
    created_at?: string | null;
    updated_at?: string | null;
};

export type Rubric = {
    rubric_id: number;
    instructor_id?: number | null;
    title: string;
    description?: string | null;
    is_public: boolean;
};

export type PerformanceTask = {
    performance_task_id: number;
    section_id: number;
    subject_id: number;
    instructor_id?: number | null;
    rubric_id?: number | null;
    task_no: number;
    term: string;
    title: string;
    instructions?: string | null;
    release_at?: string | null;
    due_at?: string | null;
    max_points?: string | number | null;
    max_attempts?: number | string | null;
    attempts_used?: number;
    attempts_remaining?: number | null;
    can_submit_more?: boolean;
    status: string;
    allow_late_submission: boolean;
    rubric?: Rubric | null;
    section?: Section | null;
    files?: PerformanceTaskFile[];
    grades?: PerformanceTaskGrade[];
    submissions?: PerformanceTaskSubmission[];
    created_at?: string | null;
    updated_at?: string | null;
};

export type PerformanceTaskFile = {
    performance_task_file_id: number;
    performance_task_id: number;
    url: string;
    original_name?: string | null;
    uploaded_by?: number | null;
    created_at?: string | null;
    updated_at?: string | null;
};

export type PerformanceTaskGrade = {
    id: number;
    performance_task_id: number;
    student_id: number;
    score?: string | number | null;
    feedback?: string | null;
    posted_at?: string | null;
    student?: Student | null;
    performance_task?: PerformanceTask | null;
    performanceTask?: PerformanceTask | null;
};

export type PerformanceTaskSubmission = {
    id: number;
    performance_task_id: number;
    student_id: number;
    submission_url?: string | null;
    file_path?: string | null;
    original_name?: string | null;
    status?: string | null;
    submitted_at?: string | null;
    created_at?: string | null;
    updated_at?: string | null;
};

export type Activity = {
    activity_id: number;
    section_id: number;
    subject_id: number;
    instructor_id?: number | null;
    term: string;
    activity_no: number;
    title: string;
    instructions?: string | null;
    release_at?: string | null;
    due_at?: string | null;
    max_points?: string | number | null;
    max_attempts?: number | null;
    attempts_used?: number;
    attempts_remaining?: number | null;
    can_submit_more?: boolean;
    status: string;
    submissions?: ActivitySubmission[];
    created_at?: string | null;
    updated_at?: string | null;
};

export type ActivitySubmissionEssay = {
    id: number;
    submission_id: number;
    essay_text?: string | null;
    word_count?: number | null;
    created_at?: string | null;
    updated_at?: string | null;
};

export type ActivitySubmissionFile = {
    id: number;
    submission_id: number;
    file_name?: string | null;
    file_path?: string | undefined;
    file_size?: number | string | null;
    created_at?: string | null;
    updated_at?: string | null;
};

export type ActivitySubmission = {
    id: number;
    activity_id: number;
    student_id: number;
    type?: string | null;
    attempt_number?: number | null;
    is_latest?: boolean | number | null;
    submitted_at?: string | null;
    timing_status?: string | null;
    status?: string | null;
    score?: string | number | null;
    feedback?: string | null;
    essay?: ActivitySubmissionEssay | null;
    files?: ActivitySubmissionFile[];
    created_at?: string | null;
    updated_at?: string | null;
};

export type Quiz = {
    quiz_id: number;
    section_id: number;
    course_id: number;
    instructor_id?: number | null;
    type: 'quiz' | 'exam' | string;
    term: string;
    quiz_no: number;
    show_results_after_days?: number | null;
    title: string;
    description?: string | null;
    instructions?: string | null;
    status: string;
    opens_at?: string | null;
    closes_at?: string | null;
    time_limit_minutes?: number | null;
    attempts_allowed?: number | null;
    total_points?: string | number | null;
    randomize_questions: boolean;
    show_results_immediately: boolean;
    questions?: QuizQuestion[];
    section?: Section | null;
    responses?: QuizResponse[];
    created_at?: string | null;
    updated_at?: string | null;
};

export type QuizResponse = {
    id?: number;
    response_id?: number;
    quiz_id: number;
    session_token?: string | null;
    user_id: number;
    score?: string | number | null;
    meta?: Record<string, unknown> | null;
    attempts_count?: number;
    quiz?: Quiz | null;
    created_at?: string | null;
    updated_at?: string | null;
};

export type QuizQuestion = {
    question_id?: number;
    quiz_question_id: number;
    quiz_id: number;
    sort_order: number;
    type?: string | null;
    question_type: 'multiple_choice' | 'identification' | 'enumeration' | 'essay' | string;
    prompt?: string | null;
    question_text: string;
    media_url?: string | null;
    media_original_name?: string | null;
    points: string | number;
    options?: string[] | null;
    answer_key?: string[] | null;
    min_words?: number | null;
    max_words?: number | null;
};

export type SectionStudentAnalytics = {
    student_id: number;
    activities_completed: number;
    activities_count: number;
    performance_tasks_completed: number;
    performance_tasks_count: number;
    quizzes_completed: number;
    quizzes_count: number;
    attendance_present: number;
    attendance_count: number;
    overall_grade?: number | null;
    completion_percent?: number | null;
    at_risk: boolean;
};

export type SectionAnalytics = {
    summary: {
        students_count: number;
        activities_count: number;
        performance_tasks_count: number;
        quizzes_count: number;
        attendance_sessions_count: number;
        activity_completion_rate?: number | null;
        performance_task_completion_rate?: number | null;
        quiz_completion_rate?: number | null;
        attendance_rate?: number | null;
        average_grade?: number | null;
        at_risk_students_count: number;
    };
    students: SectionStudentAnalytics[];
};

export type QuizScoreDistributionBucket = {
    label: string;
    count: number;
};

export type QuizAnalytics = {
    students_count: number;
    submitted_count: number;
    pending_count: number;
    attempts_count: number;
    needs_manual_review_count: number;
    average_score?: number | null;
    highest_score?: number | null;
    lowest_score?: number | null;
    pass_rate?: number | null;
    score_distribution: QuizScoreDistributionBucket[];
};

export type AttendanceStudentStatus = 'present' | 'absent' | 'late' | 'excused';

export type Attendance = {
    attendance_id: number;
    section_id: number;
    subject_id?: number | null;
    academic_term_id?: number | null;
    instructor_id?: number | null;
    term: string;
    attendance_no: number;
    title?: string | null;
    meeting_at?: string | null;
    meeting_ends_at?: string | null;
    notes?: string | null;
    status: string;
    records?: AttendanceRecord[];
    academic_term?: AcademicTerm | null;
    created_at?: string | null;
    updated_at?: string | null;
};

export type AttendanceRecord = {
    attendance_record_id: number;
    attendance_id: number;
    student_id: number;
    status: Exclude<AttendanceStudentStatus, 'present'> | string;
    remarks?: string | null;
    checked_at?: string | null;
    attendance?: Attendance | null;
    student?: Student | null;
    created_at?: string | null;
    updated_at?: string | null;
};

export type ForumTopic = {
    forum_topic_id: number;
    section_id: number;
    subject_id: number;
    instructor_id?: number | null;
    term: string;
    topic_no: number;
    title: string;
    description?: string | null;
    posted_at?: string | null;
    closes_at?: string | null;
    status: string;
    is_pinned?: boolean;
    posts?: ForumPost[];
    created_at?: string | null;
    updated_at?: string | null;
};

export type ForumPost = {
    id: number;
    forum_topic_id: number;
    user_id: number;
    message: string;
    user?: User | null;
    created_at?: string | null;
    updated_at?: string | null;
};

export type ClassResource = {
    class_resource_id: number;
    section_id: number;
    subject_id: number;
    instructor_id?: number | null;
    term: string;
    resource_no: number;
    title: string;
    resource_type: string;
    description?: string | null;
    url?: string | null;
    original_name?: string | null;
    published_at?: string | null;
    status: string;
    created_at?: string | null;
    updated_at?: string | null;
};

export type Enrollment = {
    enrollment_id: number;
    section_id: number;
    student_id: number;
    status: string;
    enrolled_at: string | null;
    dropped_at: string | null;
    final_grade: string | null;
    remarks: string | null;
    section?: Section;
    student?: Student;
};
