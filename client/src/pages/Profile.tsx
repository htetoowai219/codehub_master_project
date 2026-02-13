import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Loader2,
  LogOut,
  Pencil,
  User,
  Mail,
  Shield,
  Package,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useLogoutMutation } from "@/store/slices/userApi";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { clearUserInfo } from "@/store/slices/auth";
import { useNavigate } from "react-router";
import type { RootState } from "@/store";
import type { UserInfo } from "@/types/UserInfo";

interface Order {
  id: string;
  orderNumber: string;
  totalAmount: number;
  createdAt: string;
  status: "pending" | "processing" | "shipped";
}

// =========================
// Main Page Component
// =========================

export default function EcommerceProfilePage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [logoutMutation, { isLoading }] = useLogoutMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userInfo: UserInfo = useSelector(
    (state: RootState) => state.auth.userInfo,
  );
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const mockOrders: Order[] = [];

        setOrders(mockOrders);
      } catch (error) {
        console.error("Failed to fetch profile data", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const logoutHandler = async () => {
    try {
      await logoutMutation({});
      dispatch(clearUserInfo());
      toast.success("Logged Out Successfully.");
    } catch (error) {
      console.log(error);
    }
  };

  const handleEditProfile = () => {
    navigate("/profile/edit");
  };

  return (
    <div className="min-h-screen p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="rounded-2xl shadow-md border bg-background flex flex-col justify-between">
          <div>
            <CardHeader className="flex flex-col items-center text-center space-y-4">
              {loading ? (
                <Loader2 className="h-10 w-10 animate-spin" />
              ) : (
                <Avatar className="h-24 w-24 ring-2 ring-black">
                  <AvatarImage src={userInfo?.avatarUrl} />
                  <AvatarFallback className="text-xl bg-black text-white">
                    {userInfo?.name
                      ?.split(" ")
                      .map((n: string) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              )}

              <div className="space-y-2 mb-5">
                <CardTitle className="text-xl font-semibold flex items-center justify-center gap-2">
                  <User className="h-4 w-4" />
                  {userInfo?.name || "Loading..."}
                </CardTitle>
                <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                  <Mail className="h-4 w-4" />
                  {userInfo?.email}
                </p>
                <Badge
                  variant="secondary"
                  className="capitalize inline-flex items-center justify-center gap-1 px-3 py-1 rounded-full bg-black text-white text-xs font-medium tracking-wide shadow-sm border border-black/80"
                >
                  <Shield className="h-3 w-3" />
                  {userInfo?.role}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <Button
                variant="outline"
                className="w-full rounded-xl border-black text-black hover:bg-black hover:text-white"
                onClick={handleEditProfile}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit Info
              </Button>
            </CardContent>
          </div>

          <CardFooter className="mt-6">
            <Button
              variant="destructive"
              className="w-full rounded-xl"
              onClick={() => logoutHandler()}
              disabled={isLoading}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </CardFooter>
        </Card>

        {/* ========================= */}
        {/* Pending Orders (Right 2 Columns) */}
        {/* ========================= */}
        <Card className="lg:col-span-2 rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl font-semibold">
              Pending Orders
            </CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <div className="flex items-center justify-center py-10">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center text-muted-foreground py-10">
                No pending orders.
              </div>
            ) : (
              <ScrollArea className="h-100 pr-4">
                <div className="space-y-4">
                  {orders.map((order) => (
                    <Card
                      key={order.id}
                      className="rounded-2xl border bg-background"
                    >
                      <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div className="space-y-1">
                          <p className="font-medium">{order.orderNumber}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <Badge variant="outline" className="capitalize">
                            {order.status}
                          </Badge>
                          <p className="font-semibold">
                            ${order.totalAmount.toFixed(2)}
                          </p>
                          <Button
                            size="sm"
                            variant="secondary"
                            className="rounded-xl"
                          >
                            View
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
