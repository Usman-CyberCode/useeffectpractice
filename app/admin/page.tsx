//////////////////////// Admin Page ///////////////////////
// export default function AdminPage() {
//   return (
//     <main>
//       <h1>Admin Panel</h1>
//       <p>Welcome to Admin Dashboard!</p>
//     </main>
//   );
// }
////////////////// Admin Page with Role Check /////////////
import { isAdmin } from "../roles";

export default function AdminPage() {
  const role = "user"; // Change this to "admin" to test admin access

  if (!isAdmin(role)) {
    return <h1>Access Denied!</h1>;
  }

  return (
    <main>
      <h1>Admin Panel</h1>
      <p>Welcome Admin!</p>
    </main>
  );
}