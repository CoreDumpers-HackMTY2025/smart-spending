import { PlusIcon } from "lucide-react";
import { Button } from "./ui/button";

export default function Navbar() {
    return <div className="navbar flex flex-row justify-center items-center ">
        <Button>
            <PlusIcon/>
        </Button>
        <Button>
            <PlusIcon/>
        </Button>
        <Button>
            <PlusIcon/>
        </Button>
    </div>
}