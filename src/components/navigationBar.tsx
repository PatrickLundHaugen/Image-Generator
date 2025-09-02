import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar.tsx";
import { Separator } from "@/components/ui/separator.tsx";
import { ModeToggle } from "@/components/mode-toggle.tsx";
import { FaGithub } from "react-icons/fa";
import { Button } from "@/components/ui/button.tsx";
import {Tooltip, TooltipContent, TooltipProvider, TooltipTrigger} from "@/components/ui/tooltip.tsx";

export function NavigationBar() {
    return (
        <header className="pb-10 px-5 md:px-0">
            <div className="mx-auto max-w-5xl">
                <div className="flex justify-between items-center">
                    <h3 className="m-3w text-xl font-bold">Image Generator</h3>
                    <div className="flex items-center [&>*]:m-2">
                        <div>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="outline" size="icon"
                                                onClick={() => window.open("https://github.com/PatrickLundHaugen")}><FaGithub
                                            className="size-5"/></Button>
                                    </TooltipTrigger>
                                    <TooltipContent>GitHub Repository</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                        <div>
                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <ModeToggle/>
                                    </TooltipTrigger>
                                    <TooltipContent>GitHub Repository</TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>

                        <Avatar>
                            <AvatarImage src="https://github.com/shadcn.png"/>
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                    </div>
                </div>
                <Separator/>
            </div>

        </header>
    )
}