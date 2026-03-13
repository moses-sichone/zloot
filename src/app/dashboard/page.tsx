'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Package, 
  Settings, 
  User, 
  Gift, 
  Clock, 
  ChevronRight,
  LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuthStore } from '@/store/auth';
import { Order } from '@/types';
import { formatPrice, formatDate } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, orders, logout } = useAuthStore();

  useEffect(() => {
    // Check authentication - redirect if not logged in
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 rounded-full border-2 border-emerald-500 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {user?.name || 'Guest'}!
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <Package className="h-5 w-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{orders.length}</p>
                  <p className="text-xs text-muted-foreground">Total Orders</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Gift className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {orders.reduce((sum, o) => sum + o.items.length, 0)}
                  </p>
                  <p className="text-xs text-muted-foreground">Gift Cards</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-purple-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">
                    {formatPrice(orders.reduce((sum, o) => sum + o.total, 0))}
                  </p>
                  <p className="text-xs text-muted-foreground">Total Spent</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                  <User className="h-5 w-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{user?.email?.split('@')[0]}</p>
                  <p className="text-xs text-muted-foreground">Account</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Orders */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Recent Orders</CardTitle>
                  <CardDescription>Your purchase history</CardDescription>
                </div>
                {orders.length > 0 && (
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                )}
              </CardHeader>
              <CardContent>
                {orders.length === 0 ? (
                  <div className="text-center py-8">
                    <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="font-semibold mb-2">No orders yet</h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      Start shopping to see your orders here.
                    </p>
                    <Button className="bg-emerald-600 hover:bg-emerald-700" asChild>
                      <Link href="/store">Browse Products</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.slice(0, 5).map((order) => (
                      <OrderItem key={order.id} order={order} />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-between" asChild>
                  <Link href="/store">
                    Browse Store
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
                
                <Button variant="outline" className="w-full justify-between" asChild>
                  <Link href="/dashboard/settings">
                    Account Settings
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-between text-red-500 hover:text-red-600"
                  onClick={logout}
                >
                  Sign Out
                  <LogOut className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Help Card */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-lg">Need Help?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Having trouble with an order or need assistance?
                </p>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/contact">Contact Support</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function OrderItem({ order }: { order: Order }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 border">
      <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
        <Package className="h-5 w-5 text-emerald-500" />
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium font-mono text-sm">{order.orderNumber}</p>
          <Badge className="bg-emerald-500 text-xs">Completed</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          {order.items.length} item(s) • {formatDate(order.createdAt)}
        </p>
      </div>
      
      <div className="text-right">
        <p className="font-semibold">{formatPrice(order.total)}</p>
      </div>
    </div>
  );
}
