import { SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    const page = usePage();
    const currentPath = window.location.pathname;
    
    return (
        <SidebarGroup className="px-2 py-0">
            <SidebarGroupLabel>Menu Utama</SidebarGroupLabel>
            <SidebarMenu>
                {items.map((item) => {
                    const isActive = currentPath === item.url || 
                        (item.url !== '/' && currentPath.startsWith(item.url));
                    
                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton 
                                asChild 
                                isActive={isActive}
                                tooltip={item.title}
                                className={cn(
                                    item.isComingSoon && 'opacity-60 cursor-not-allowed'
                                )}
                            >
                                {item.isComingSoon ? (
                                    <div className="flex w-full items-center gap-2">
                                        {item.icon && <item.icon className="h-4 w-4" />}
                                        <span>{item.title}</span>
                                        <Clock className="ml-auto h-3 w-3" />
                                    </div>
                                ) : (
                                    <Link href={item.url} prefetch>
                                        {item.icon && <item.icon className="h-4 w-4" />}
                                        <span>{item.title}</span>
                                    </Link>
                                )}
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
            </SidebarMenu>
        </SidebarGroup>
    );
}