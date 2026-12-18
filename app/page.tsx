// "use client";
// // import { useState, useEffect } from "react";
// // export default function Home() {
// //   const [count, setCount] = useState(0);
// //   useEffect(() => {
// //     console.log("update count", count);
// //   }, [count]);
// //   return (
// //     <main>
// //       <h1>Welcome to the use Effect Practice</h1>
// //       <h2>Count: {count}</h2>
// //       <button style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }} onClick={() => setCount(count + 1)}>
// //         Increment Count
// //       </button>
// //       <button style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }} onClick={() => setCount(count - 1)}>
// //         Decrement Count
// //       </button>
// //       <button style={{ border: '1px solid #ccc', padding: '10px', margin: '5px' }} onClick={() => setCount(0)}>
// //         Reset Count
// //       </button>
// //       <p>This is the main content of the home page.</p>
// //     </main>
// //   );
// // }
// //////////////////// Use Effect Cleanup Function Practice ///////////////////////
// // import { useState, useEffect } from "react";

// // export default function Home() {
// //   const [count, setCount] = useState(0);

// //   useEffect(() => {
// //     const timer = setInterval(() => {
// //       setCount((prev) => prev + 1);
// //     }, 1000);

// //     return () => {
// //       clearInterval(timer);
// //       console.log("Timer stopped");
// //     };
// //   }, []);

// //   return (
// //     <main>
// //       <h1>Cleanup Function Practice</h1>
// //       <h2>Timer: {count}</h2>
// //     </main>
// //   );
// // }


// ///////////// Timer App with Start, Stop, and Reset buttons /////////////
// // import { useState, useEffect } from "react";

// // export default function Home() {
// //   const [count, setCount] = useState(0);
// //   const [isRunning, setIsRunning] = useState(false);

// //   useEffect(() => {
// //     if (!isRunning) return;

// //     const timer = setInterval(() => {
// //       setCount((prev) => prev + 1);
// //     }, 1000);

// //     return () => {
// //       clearInterval(timer);
// //       console.log("Timer Cleaned");
// //     };
// //   }, [isRunning]);

// //   return (
// //     <main>
// //       <h1>Timer App</h1>

// //       <h2>Time: {count} Seconds</h2>

// //       <button style={{margin:'10px',padding:'10px', border:'1px solid #ccc'}} onClick={() => setIsRunning(true)}>
// //         Start
// //       </button>

// //       <button style={{margin:'10px',padding:'10px', border:'1px solid #ccc'}} onClick={() => setIsRunning(false)}>
// //         Stop
// //       </button>

// //       <button
// //         style={{margin:'10px',padding:'10px', border:'1px solid #ccc'}}
// //         onClick={() => {
// //           setIsRunning(false);
// //           setCount(0);
// //         }}
// //       >
// //         Reset
// //       </button>
// //     </main>
// //   );
// // }



// ///////////////////////// Fetch API Practice ///////////////////////

// // import { useState, useEffect } from "react";

// // type User = {
// //   id: number;
// //   name: string;
// //   email: string;
// // };

// // export default function Home() {
// //   const [users, setUsers] = useState<User[]>([]);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     async function getUsers() {
// //       try {
// //         const response = await fetch(
// //           "https://jsonplaceholder.typicode.com/users"
// //         );

// //         const data = await response.json();

// //         setUsers(data);
// //       } catch (error) {
// //         console.log("Error fetching users:", error);
// //       } finally {
// //         setLoading(false);
// //       }
// //     }

// //     getUsers();
// //   }, []);

// //   return (
// //     <main>
// //       <h1>Users List</h1>

// //       {loading ? (
// //         <p>Loading...</p>
// //       ) : (
// //         users.map((user) => (
// //           <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }} key={user.id}>
// //             <h2>{user.id}</h2>
// //             <h2>{user.name}</h2>
// //             <p>{user.email}</p>
// //           </div>
// //         ))
// //       )}
// //     </main>
// //   );
// // }

// ////////////////////////////// Fetch API with Error Handling and Reload Button ///////////////////////////


// import { useState, useEffect } from "react";

// type User = {
//   id: number;
//   name: string;
//   email: string;
// };

// export default function Home() {
//   const [users, setUsers] = useState<User[]>([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch(
//         "https://jsonplaceholder.typicode.com/users"
//       );

//       if (!response.ok) {
//         throw new Error("Failed to fetch users");
//       }

//       const data = await response.json();

//       setUsers(data);
//     } catch (error) {
//       setError("Something went wrong!");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return (
//     <main>
//       <h1>Users Management</h1>

//       <button onClick={fetchUsers}>
//         Reload Users
//       </button>

//       {loading && <p>Loading...</p>}

//       {error && <p>{error}</p>}

//       {!loading && !error &&
//         users.map((user) => (
//           <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }} key={user.id}>
//             <h2>{user.name}</h2>
//             <p>{user.email}</p>
//           </div>
//         ))
//       }
//     </main>
//   );
// }

///////////////////////////// Server-side Fetching ///////////////////////////

// type User = {
//   id: number;
//   name: string;
//   email: string;
// };

// export default async function Home() {
//   const response = await fetch(
//     "https://jsonplaceholder.typicode.com/users",
//   {
//     cache:"no-store",
//   }
//   );

//   if (!response.ok) {
//     throw new Error("Failed to fetch users");
//   }

//   const users: User[] = await response.json();

//   return (
//     <main>
//       <h1>Server-side Fetching</h1>

//       {users.map((user) => (
//         <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }} key={user.id}>
//           <h2>{user.name}</h2>
//           <p>{user.email}</p>
//         </div>
//       ))}
//     </main>
//   );
// }

//////////////////////////server-side Fetching with Revalidation ///////////////////////////
// type Post = {
//   id: number;
//   title: string;
//   body: string;
// };

// export default async function Home() {
//   const response = await fetch(
//     "https://jsonplaceholder.typicode.com/posts",
//     {
//       next: {
//         revalidate: 30,
//       },
//     }
//   );

//   if (!response.ok) {
//     throw new Error("Failed to fetch posts");
//   }

//   const posts: Post[] = await response.json();

//   return (
//     <main>
//       <h1>Posts List</h1>

//       {posts.slice(0, 10).map((post) => (
//         <div key={post.id}>
//           <h2>{post.title}</h2>
//           <p>{post.body}</p>
//         </div>
//       ))}
//     </main>
//   );
// }
