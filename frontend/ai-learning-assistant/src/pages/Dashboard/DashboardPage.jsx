import { useState, useEffect } from "react";
import Spinner from "@/components/common/Spinner";
import progressService from "@/services/progressService";
import toast from "react-hot-toast";
import { FileText, BookOpen, BrainCircuit, TrendingUp, Clock } from "lucide-react";

const DashboardPage = () => {

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);


  return (
    <div>DashboardPage</div>
  )
}

export default DashboardPage