import ActivityController from './ActivityController';
import AdminController from './AdminController';
import AttendanceController from './AttendanceController';
import Auth from './Auth';
import BranchController from './BranchController';
import ClassResourceController from './ClassResourceController';
import CourseController from './CourseController';
import DepartmentController from './DepartmentController';
import EnrollmentController from './EnrollmentController';
import ForumTopicController from './ForumTopicController';
import HomeController from './HomeController';
import InstructorClassWorkflowController from './InstructorClassWorkflowController';
import InstructorController from './InstructorController';
import LessonController from './LessonController';
import PerformanceTaskController from './PerformanceTaskController';
import QuizController from './QuizController';
import RubricController from './RubricController';
import SchoolYearController from './SchoolYearController';
import SectionController from './SectionController';
import Settings from './Settings';
import StudentController from './StudentController';
import StudentLmsController from './StudentLmsController';
import SubjectController from './SubjectController';
import UserController from './UserController';
const Controllers = {
    HomeController: Object.assign(HomeController, HomeController),
    Settings: Object.assign(Settings, Settings),
    Auth: Object.assign(Auth, Auth),
    UserController: Object.assign(UserController, UserController),
    StudentController: Object.assign(StudentController, StudentController),
    InstructorController: Object.assign(InstructorController, InstructorController),
    AdminController: Object.assign(AdminController, AdminController),
    SectionController: Object.assign(SectionController, SectionController),
    SubjectController: Object.assign(SubjectController, SubjectController),
    SchoolYearController: Object.assign(SchoolYearController, SchoolYearController),
    CourseController: Object.assign(CourseController, CourseController),
    DepartmentController: Object.assign(DepartmentController, DepartmentController),
    BranchController: Object.assign(BranchController, BranchController),
    EnrollmentController: Object.assign(EnrollmentController, EnrollmentController),
    LessonController: Object.assign(LessonController, LessonController),
    PerformanceTaskController: Object.assign(PerformanceTaskController, PerformanceTaskController),
    RubricController: Object.assign(RubricController, RubricController),
    ActivityController: Object.assign(ActivityController, ActivityController),
    QuizController: Object.assign(QuizController, QuizController),
    AttendanceController: Object.assign(AttendanceController, AttendanceController),
    ForumTopicController: Object.assign(ForumTopicController, ForumTopicController),
    ClassResourceController: Object.assign(ClassResourceController, ClassResourceController),
    InstructorClassWorkflowController: Object.assign(InstructorClassWorkflowController, InstructorClassWorkflowController),
    StudentLmsController: Object.assign(StudentLmsController, StudentLmsController),
};

export default Controllers;
