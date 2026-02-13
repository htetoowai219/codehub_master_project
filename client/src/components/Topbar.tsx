import { LogIn, Search, ShoppingCart, User } from "lucide-react";
import SearchBox from "../common/SearchBox";
import { Link } from "react-router";
import type { RootState } from "@/store";
import { useDispatch, useSelector } from "react-redux";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { clearUserInfo } from "@/store/slices/auth";
import { useLogoutMutation } from "@/store/slices/userApi";
import { toast } from "sonner";

interface TopbarProps {
  toggleCart: () => void;
}

const Topbar = ({ toggleCart }: TopbarProps) => {
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const dispatch = useDispatch();
  const [logoutMutation, { isLoading }] = useLogoutMutation();

  const logoutHandler = async () => {
    try {
      await logoutMutation({});
      dispatch(clearUserInfo());
      toast.success("Logged Out Successfully.");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="text-white bg-black py-6 px-10 md:px-0">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to={"/"}>
          <h2 className="font-extrabold text-xl  md:text-3xl">SHOP.COM</h2>
        </Link>
        <SearchBox />
        <div className="flex items-center gap-6 cursor-pointer">
          <Search className="block md:hidden" />
          <ShoppingCart onClick={toggleCart} className="hover:scale-[110%]" />
          {userInfo ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <User />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuItem className="cursor-pointer">
                    <Link to={"/profile"} className="w-full h-full">
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer"
                    disabled={isLoading}
                  >
                    <span
                      className="text-red-600 w-full h-full"
                      onClick={() => logoutHandler()}
                    >
                      Logout
                    </span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to={"/login"}>
              <LogIn className="hover:scale-[110%]" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
