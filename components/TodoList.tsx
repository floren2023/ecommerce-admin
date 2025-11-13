"use client";
import React, { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card } from "./ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "./ui/button";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";


const TodoList = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [open, setOpen] = useState(false);
  return (
    <div>
      <h1 className="font-sm font-medium mb-6">To Do List</h1>
      <div className="justify-center mx-auto ">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button className="text-sm w-full mb-6">
                <CalendarIcon/>
                 {date ? format(date, "PPP") : <span>Pick a date</span>}</Button>
          </PopoverTrigger>
          <PopoverContent className="p-0 w-auto"> 
            <Calendar
          mode="single"
          selected={date}
          onSelect={(date,open)=>{setDate(date)
            setOpen(false)}

          }
          className="rounded-lg border mx-auto justify-center mb-4"
        /></PopoverContent>
        </Popover>
       
      </div>

      <ScrollArea className="h-[400px]  rounded-md border p-2">
        <div className="flex flex-col gap-4">
          <Card>
            <div className="flex items-center gap-4 p-2  text-sm text-muted-foreground">
              <Checkbox id="item1" checked />
              <label htmlFor="item1">Lorem ipsum etc ets</label>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4 p-2 text-sm text-muted-foreground">
              <Checkbox id="item1" checked />
              <label htmlFor="item1">Lorem ipsum etc ets</label>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4 p-2 text-sm text-muted-foreground">
              <Checkbox id="item1" checked />
              <label htmlFor="item1">Lorem ipsum etc ets</label>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4 p-2 text-sm text-muted-foreground">
              <Checkbox id="item1" checked />
              <label htmlFor="item1">Lorem ipsum etc ets</label>
            </div>
          </Card>
          <Card>
            <div className="flex items-center gap-4 p-2 text-sm text-muted-foreground">
              <Checkbox id="item1" checked />
              <label htmlFor="item1">Lorem ipsum etc ets</label>
            </div>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
};

export default TodoList;
