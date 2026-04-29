"use client";

import React, { useState } from "react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator,
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Loader2, RefreshCcw, FileText, Trash2, Eye } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { useGetApiV10Ticket, usePutApiV10TicketId, useDeleteApiV10TicketId } from "@/api/endpoints/ticket";
import { TicketStatus } from "@/api/models/ticketStatus";
import { Ticket } from "@/api/models/ticket";

import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";

const STATUS_CONFIG: Record<string, { color: string; label: string }> = {
  'New': { color: 'bg-blue-500 hover:bg-blue-600', label: 'Mới' },
  'Processing': { color: 'bg-yellow-500 hover:bg-yellow-600', label: 'Đang xử lý' },
  'Completed': { color: 'bg-green-500 hover:bg-green-600', label: 'Hoàn thành' },
  'Cancelled': { color: 'bg-slate-500 hover:bg-slate-600', label: 'Đã hủy' }
};

const PAGE_SIZE = 6;

export default function TicketsClient() {
  const { toast } = useToast();
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [viewingTicket, setViewingTicket] = useState<Ticket | null>(null);
  const [page, setPage] = useState(1);

  // Use Generated Hook for fetching with pagination and sorting
  const { data, isLoading, refetch, isFetching } = useGetApiV10Ticket({
    page,
    pageSize: PAGE_SIZE,
    sortField: 'created_at',
    sortOrder: 'desc'
  });

  // Use Generated Hooks for mutations
  const updateMutation = usePutApiV10TicketId();
  const deleteMutation = useDeleteApiV10TicketId();

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    updateMutation.mutate({
      id,
      data: { status: newStatus as TicketStatus }
    }, {
      onSuccess: () => {
        toast({
          title: "Thành công",
          description: "Đã cập nhật trạng thái yêu cầu"
        });
        refetch();
        if (viewingTicket?.id === id) {
          setViewingTicket((prev: Ticket | null) => prev ? ({ ...prev, status: newStatus as TicketStatus }) : null);
        }
      },
      onError: (error: Error) => {
        toast({
          title: "Lỗi",
          description: error.message || "Không thể cập nhật trạng thái",
          variant: "destructive"
        });
      },
      onSettled: () => {
        setUpdatingId(null);
      }
    });
  };

  const handleDelete = async () => {
    if (!deletingId) return;

    deleteMutation.mutate({ id: deletingId }, {
      onSuccess: () => {
        toast({
          title: "Thành công",
          description: "Đã xóa yêu cầu liên hệ"
        });
        refetch();
      },
      onError: (error: Error) => {
        toast({
          title: "Lỗi",
          description: error.message || "Không thể xóa yêu cầu",
          variant: "destructive"
        });
      },
      onSettled: () => {
        setDeletingId(null);
      }
    });
  };

  // Flexible data extraction based on generated models
  const tickets = (data?.responseData?.rows || []) as Ticket[];
  const totalCount = data?.responseData?.count || 0;
  const totalPages = Math.ceil(totalCount / PAGE_SIZE);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        <p className="text-slate-500 font-medium">Đang tải danh sách yêu cầu...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Yêu cầu liên hệ</h1>
          <p className="text-slate-500">Quản lý và xử lý các yêu cầu liên hệ từ khách hàng ({totalCount})</p>
        </div>
        <Button 
          onClick={() => refetch()} 
          variant="outline" 
          size="sm" 
          className="gap-2"
          disabled={isFetching}
        >
          <RefreshCcw className={isFetching ? "w-4 h-4 animate-spin" : "w-4 h-4"} />
          Làm mới
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead className="font-semibold">Khách hàng</TableHead>
              <TableHead className="font-semibold">Website</TableHead>
              <TableHead className="font-semibold">Nội dung</TableHead>
              <TableHead className="font-semibold">Trạng thái</TableHead>
              <TableHead className="font-semibold">Ngày gửi</TableHead>
              <TableHead className="w-[100px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tickets.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-64 text-center">
                  <div className="flex flex-col items-center justify-center space-y-2 text-slate-500">
                    <div className="p-3 bg-slate-100 rounded-full">
                      <FileText className="w-6 h-6 text-slate-400" />
                    </div>
                    <p className="font-medium">Chưa có yêu cầu liên hệ nào</p>
                    <p className="text-sm">Khi có khách hàng gửi form, yêu cầu sẽ xuất hiện tại đây.</p>
                    <Button onClick={() => refetch()} variant="outline" size="sm" className="mt-2">
                      Thử tải lại
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              tickets.map((ticket: Ticket) => (
                <TableRow key={ticket.id} className="hover:bg-slate-50/50 transition-colors">
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-900">{ticket.full_name}</span>
                      <span className="text-sm text-slate-500">{ticket.phone_number}</span>
                      {ticket.email && <span className="text-xs text-slate-400">{ticket.email}</span>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-slate-100 text-slate-700 font-normal">
                      {ticket.website}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-[250px]">
                    <p className="text-sm text-slate-600 line-clamp-1" title={ticket.message}>
                      {ticket.message}
                    </p>
                  </TableCell>
                  <TableCell>
                    {updatingId === ticket.id ? (
                      <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                    ) : (
                      <Badge className={STATUS_CONFIG[ticket.status as string]?.color || 'bg-slate-500'}>
                        {STATUS_CONFIG[ticket.status as string]?.label || ticket.status}
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-slate-500">
                    {ticket.created_at ? format(new Date(ticket.created_at), 'dd/MM/yyyy HH:mm') : '---'}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                        onClick={() => setViewingTicket(ticket)}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                          <DropdownMenuItem onClick={() => handleUpdateStatus(ticket.id as string, 'New')}>
                            Đánh dấu Mới
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(ticket.id as string, 'Processing')}>
                            Đang xử lý
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(ticket.id as string, 'Completed')}>
                            Hoàn thành
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(ticket.id as string, 'Cancelled')}>
                            Hủy yêu cầu
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            onClick={() => setDeletingId(ticket.id as string)} 
                            className="text-red-600 focus:text-red-600"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Xóa vĩnh viễn
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        
        {/* Pagination UI */}
        {totalPages > 1 && (
          <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    href="#" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (page > 1) setPage(page - 1);
                    }}
                    className={page === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
                
                {Array.from({ length: totalPages }).map((_, i) => (
                  <PaginationItem key={i + 1}>
                    <PaginationLink 
                      href="#" 
                      isActive={page === i + 1}
                      onClick={(e) => {
                        e.preventDefault();
                        setPage(i + 1);
                      }}
                    >
                      {i + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext 
                    href="#" 
                    onClick={(e) => {
                      e.preventDefault();
                      if (page < totalPages) setPage(page + 1);
                    }}
                    className={page === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>

      {/* Chi tiết yêu cầu Modal */}
      <Dialog open={!!viewingTicket} onOpenChange={(open) => !open && setViewingTicket(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-xl">
              Chi tiết yêu cầu liên hệ
              {viewingTicket && (
                <Badge className={STATUS_CONFIG[viewingTicket.status as string]?.color}>
                  {STATUS_CONFIG[viewingTicket.status as string]?.label}
                </Badge>
              )}
            </DialogTitle>
          </DialogHeader>
          {viewingTicket && (
            <div className="space-y-6 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Khách hàng</p>
                  <p className="text-slate-900 font-medium">{viewingTicket.full_name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Điện thoại</p>
                  <p className="text-slate-900 font-medium">{viewingTicket.phone_number}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Email</p>
                  <p className="text-slate-900 font-medium">{viewingTicket.email || '---'}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ngày gửi</p>
                  <p className="text-slate-900 font-medium">
                    {viewingTicket.created_at ? format(new Date(viewingTicket.created_at), 'dd/MM/yyyy HH:mm:ss') : '---'}
                  </p>
                </div>
                <div className="col-span-2 space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Nguồn website</p>
                  <Badge variant="secondary">{viewingTicket.website}</Badge>
                </div>
              </div>
              
              <div className="space-y-2 border-t pt-4">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Nội dung tin nhắn</p>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 min-h-[100px] whitespace-pre-wrap text-slate-700 leading-relaxed">
                  {viewingTicket.message}
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t pt-4">
                <Button variant="outline" onClick={() => setViewingTicket(null)}>Đóng</Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="bg-blue-600 hover:bg-blue-700">Cập nhật trạng thái</Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-40">
                    <DropdownMenuItem onClick={() => handleUpdateStatus(viewingTicket.id as string, 'New')}>Mới</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleUpdateStatus(viewingTicket.id as string, 'Processing')}>Đang xử lý</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleUpdateStatus(viewingTicket.id as string, 'Completed')}>Hoàn thành</DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleUpdateStatus(viewingTicket.id as string, 'Cancelled')}>Hủy yêu cầu</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deletingId} onOpenChange={(open) => !open && setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Bạn có chắc chắn muốn xóa?</AlertDialogTitle>
            <AlertDialogDescription>
              Hành động này không thể hoàn tác. Yêu cầu liên hệ này sẽ bị xóa vĩnh viễn khỏi hệ thống.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Hủy</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700"
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              Xác nhận xóa
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
