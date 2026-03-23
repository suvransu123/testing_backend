import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text, Stars } from "@react-three/drei";
import * as THREE from "three";
import "./AdminDashboard.css";

type User = {
  _id: string;
  name: string;
  email: string;
  role: string;
};

// ─── 3D Globe ─────────────────────────────────────────────────────────────
const GlobeDot = ({ position }: { position: [number, number, number] }) => {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    ref.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2 + position[0]) * 0.3);
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.08, 8, 8]} />
      <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={1} />
    </mesh>
  );
};

const Globe = ({ userCount }: { userCount: number }) => {
  const globeRef = useRef<THREE.Mesh>(null!);

  useFrame(() => {
    globeRef.current.rotation.y += 0.003;
  });

  // Generate dots on sphere surface
  const dots = Array.from({ length: Math.min(userCount * 3 + 12, 60) }, (_, i) => {
    const phi   = Math.acos(-1 + (2 * i) / 60);
    const theta = Math.sqrt(60 * Math.PI) * phi;
    const r = 2.15;
    return [
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi),
    ] as [number, number, number];
  });

  return (
    <group ref={globeRef}>
      {/* Globe sphere */}
      <mesh>
        <sphereGeometry args={[2, 48, 48]} />
        <meshStandardMaterial
          color="#0a0a2e"
          transparent
          opacity={0.85}
          wireframe={false}
        />
      </mesh>
      {/* Wireframe overlay */}
      <mesh>
        <sphereGeometry args={[2.02, 24, 24]} />
        <meshBasicMaterial color="#1e3a5f" wireframe transparent opacity={0.4} />
      </mesh>
      {/* User dots */}
      {dots.map((pos, i) => (
        <GlobeDot key={i} position={pos} />
      ))}
    </group>
  );
};

const GlobeScene = ({ userCount }: { userCount: number }) => (
  <Canvas camera={{ position: [0, 0, 6], fov: 45 }} style={{ background: "transparent" }}>
    <ambientLight intensity={0.4} />
    <pointLight position={[10, 10, 10]} intensity={1} color="#00ff88" />
    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#7c3aed" />
    <Stars radius={80} depth={40} count={800} factor={3} fade />
    <Globe userCount={userCount} />
    <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
  </Canvas>
);

// ─── 3D Bar Chart ──────────────────────────────────────────────────────────
const Bar3D = ({
  height,
  position,
  color,
  label,
  value,
}: {
  height: number;
  position: [number, number, number];
  color: string;
  label: string;
  value: number;
}) => {
  const ref = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    const scale = hovered ? 1.1 : 1;
    ref.current.scale.x = THREE.MathUtils.lerp(ref.current.scale.x, scale, 0.1);
    ref.current.scale.z = THREE.MathUtils.lerp(ref.current.scale.z, scale, 0.1);
  });

  return (
    <group position={position}>
      <mesh
        ref={ref}
        position={[0, height / 2, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.6, height, 0.6]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered ? 0.5 : 0.2}
          transparent
          opacity={0.9}
        />
      </mesh>
      <Text position={[0, -0.4, 0]} fontSize={0.25} color="#94a3b8" anchorX="center">
        {label}
      </Text>
      <Text position={[0, height + 0.3, 0]} fontSize={0.28} color="#e2e8f0" anchorX="center">
        {value}
      </Text>
    </group>
  );
};

const BarChartScene = ({
  data,
}: {
  data: { label: string; value: number; color: string }[];
}) => {
  const max = Math.max(...data.map((d) => d.value), 1);
  const spacing = 1.2;
  const totalWidth = (data.length - 1) * spacing;

  return (
    <Canvas camera={{ position: [0, 3, 8], fov: 50 }} style={{ background: "transparent" }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 8, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-5, 4, -5]} intensity={0.8} color="#7c3aed" />
      <OrbitControls enableZoom={false} enablePan={false} />

      {/* Floor grid */}
      <gridHelper args={[12, 12, "#1e2a3a", "#1e2a3a"]} position={[0, 0, 0]} />

      {data.map((d, i) => (
        <Bar3D
          key={i}
          height={(d.value / max) * 3.5 + 0.2}
          position={[i * spacing - totalWidth / 2, 0, 0]}
          color={d.color}
          label={d.label}
          value={d.value}
        />
      ))}
    </Canvas>
  );
};

// ─── Admin Dashboard ───────────────────────────────────────────────────────
const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/v1/admin", { withCredentials: true })
      .then((res) => setUsers(res.data.users || []))
      .catch(() => navigate("/login"));
  }, []);

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalUsers  = users.length;
  const totalAdmins = users.filter((u) => u.role === "admin").length;
  const totalNormal = users.filter((u) => u.role === "user").length;

  // Bar chart data
  const letterCount: Record<string, number> = {};
  users.forEach((u) => {
    const l = u.name.charAt(0).toUpperCase();
    letterCount[l] = (letterCount[l] || 0) + 1;
  });
  const colors = ["#00ff88","#60a5fa","#7c3aed","#f59e0b","#f87171","#34d399","#a78bfa"];
  const barChartData = Object.entries(letterCount).map(([label, value], i) => ({
    label,
    value,
    color: colors[i % colors.length],
  }));

//   const deleteUser = async (id: string) => {
//     try {
//       await axios.delete(`http://localhost:4000/api/v1/admin/users/${id}`, {
//         withCredentials: true,
//       });
//       setUsers(users.filter((u) => u._id !== id));
//     } catch (error) {
//       console.log(error);
//     }
//   };

  return (
    <div className="admin-wrapper">
      <div className="admin-container">
        <h1 className="admin-title">👑 Admin Dashboard</h1>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <span className="stat-num">{totalUsers}</span>
            <span className="stat-label">Total Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-num blue">{totalNormal}</span>
            <span className="stat-label">Regular Users</span>
          </div>
          <div className="stat-card">
            <span className="stat-num green">{totalAdmins}</span>
            <span className="stat-label">Admins</span>
          </div>
        </div>

        {/* 3D Section */}
        <div className="threejs-row">

          {/* 3D Globe */}
          <div className="threejs-card">
            <h3>🌍 User Globe</h3>
            <p className="chart-sub">Each dot = a registered user</p>
            <div className="canvas-wrap">
              <GlobeScene userCount={totalUsers} />
            </div>
          </div>

          {/* 3D Bar Chart */}
          <div className="threejs-card">
            <h3>📊 3D User Chart</h3>
            <p className="chart-sub">Users by name initial — hover bars</p>
            <div className="canvas-wrap">
              {barChartData.length > 0 ? (
                <BarChartScene data={barChartData} />
              ) : (
                <div className="no-data">No users yet</div>
              )}
            </div>
          </div>
        </div>

        {/* Search + Cards */}
        <div className="search-row">
          <h2 className="section-title">All Users</h2>
          <input
            type="text"
            placeholder="Search user..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="cards-grid">
          {filteredUsers.map((user) => (
            <div key={user._id} className="user-card">
              <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
              <span className={`badge ${user.role}`}>{user.role}</span>
              {/* <button onClick={() => deleteUser(user._id)} className="delete-btn">
                Delete
              </button> */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;