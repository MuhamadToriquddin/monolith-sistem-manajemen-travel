
  import { 
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle
   } from "@/components/ui/dialog"
  import { CancelButton } from "../button/cancel-button"
  import { CloseButton } from "../button/close-button"
  import { DeleteButton } from "../button/delete-button"
  
   interface dialogTemplateProps{
    isOpen:boolean,
    closeOpen:()=>void,
    title:string,
    description:string,
    onClick:()=>void
   }

  export function AlertModal({isOpen,closeOpen,title,description,onClick}:dialogTemplateProps) {
    return (
        <>
        <Dialog open={isOpen} onOpenChange={closeOpen}>
              <DialogContent className="w-auto max-h-11/12 min-w-[500px] p-4 ">
                <DialogHeader>
                  <DialogTitle className="text-md">{title}</DialogTitle>
                  <DialogDescription className="text-xs text-red-600">
                    {description}
                  </DialogDescription>
                </DialogHeader>
                <div className="flex justify-between pt-2">
                    <CloseButton onClick={closeOpen}/>
                    <DeleteButton onClick={onClick}/>
                </div>
              </DialogContent>
            </Dialog>
        </>
    )
  }
  

  export function AlertModalCancel({isOpen,closeOpen,title,description,onClick}:dialogTemplateProps) {
    return (
        <>
        <Dialog open={isOpen} onOpenChange={closeOpen}>
              <DialogContent className="w-auto max-h-11/12 min-w-[500px] p-4 ">
                <DialogHeader>
                  <DialogTitle className="text-md">{title}</DialogTitle>
                  <DialogDescription className="text-xs text-red-600">
                    {description}
                  </DialogDescription>
                </DialogHeader>
                <div className="flex justify-between pt-2">
                    <CloseButton onClick={closeOpen}/>
                    <CancelButton onClick={onClick}/>
                </div>
              </DialogContent>
            </Dialog>
        </>
    )
  }