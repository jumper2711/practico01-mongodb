import mongoose from 'mongoose';
import dns from "dns";
// Forzar servidores DNS: Google y Cloudflare
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const MONGODB_URI = 'mongodb+srv://grupo-19:grupo-19@cluster0.blryo.mongodb.net/NodeMod3Cohorte5'
//mongodb+srv://grupo-19:grupo-19@cluster0.blryo.mongodb.net/NodeMod3Cohorte5
export const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB');
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    process.exit(1);
  }
};