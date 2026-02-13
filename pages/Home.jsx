import StudentHome from './StudentHome';
import AdminHome from './AdminHome'; // New file for Tutor, HOD, Warden, Librarian
import PrincipalHome from './PrincipalHome'; // New file for Principal

export default function Home() {
  // Mock role selection for prototype
  const userRole = localStorage.getItem('userRole') || 'ROLE_STUDENT';

  if (userRole === 'ROLE_STUDENT') return <StudentHome />;
  if (userRole === 'ROLE_PRINCIPAL') return <PrincipalHome />;
  
  // All other staff roles share the Admin view but see different data
  return <AdminHome role={userRole} />;
}