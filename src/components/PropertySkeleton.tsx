// components/PropertySkeleton.tsx
import { Card, Skeleton } from "@heroui/react";

export const PropertySkeleton = () => (
    <Card className="glass w-full h-[450px] p-0 rounded-[2.5rem] border-none shadow-none">
        <Skeleton className="rounded-t-[2.5rem]">
            <div className="h-60 bg-default-300"></div>
        </Skeleton>
        <div className="p-8 space-y-4">
            <Skeleton className="w-3/5 rounded-2xl">
                <div className="h-6 bg-default-200"></div>
            </Skeleton>
            <Skeleton className="w-4/5 rounded-2xl">
                <div className="h-4 bg-default-200"></div>
            </Skeleton>
            <div className="flex gap-3 pt-4">
                <Skeleton className="w-12 h-12 rounded-2xl bg-default-300" />
                <Skeleton className="w-12 h-12 rounded-2xl bg-default-300" />
            </div>
        </div>
    </Card>
);
