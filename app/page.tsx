import AppAreaChart from "@/components/AppAreaChart";
import AppChart from "@/components/AppChart";
import AppLineChart from "@/components/AppLineChart";
import AppPieChart from "@/components/AppPieChart";
import CardList from "@/components/CardList";
import TodoList from "@/components/TodoList";
import Image from "next/image";


export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4 lg:col-span-2 md:col-span-1 2xl:col-span-2 rounded-lg"><AppChart/></div>
      <div className="bg-primary-foreground p-4 rounded-lg"><CardList title="Latest Transactions"/></div>

      <div className="bg-primary-foreground p-4 rounded-lg"><AppPieChart/></div>
            <div className="bg-primary-foreground p-4 rounded-lg"><TodoList/></div>
      <div className="bg-primary-foreground p-4 lg:col-span-2 md:col-span-1 2xl:col-span-2 rounded-lg"><AppAreaChart/></div>
       <div className="bg-primary-foreground p-4 rounded-lg"><CardList title="Popular Content"/></div>
         
    </div>
  );
}
