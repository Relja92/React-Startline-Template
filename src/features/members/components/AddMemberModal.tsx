import { useState } from 'react'
import { useAtom } from 'jotai'
import { Modal, Input, Button } from '@/components/ui'
import { useToast } from '@/components/ui'
import { addMemberModalOpenAtom } from '../store'
import { useMemberActions } from '../hooks'
import type { CreateMemberPayload } from '../types'

export function AddMemberModal() {
  const [open, setOpen] = useAtom(addMemberModalOpenAtom)
  const { create } = useMemberActions()
  const { toast } = useToast()

  const [form, setForm] = useState<CreateMemberPayload>({ firstName: '', lastName: '', email: '', age: 25 })

  const handleSubmit = async () => {
    if (!form.firstName || !form.email) { toast('Please fill in all fields', 'warning'); return }
    try {
      await create.mutateAsync(form)
      toast(`${form.firstName} ${form.lastName} added`, 'success')
      setForm({ firstName: '', lastName: '', email: '', age: 25 })
      setOpen(false)
    } catch {
      toast('Failed to add member', 'error')
    }
  }

  return (
    <Modal open={open} onClose={() => setOpen(false)} title="Add new member" description="Create a new user via DummyJSON API."
      footer={<><Button variant="ghost" size="sm" onClick={() => setOpen(false)}>Cancel</Button><Button size="sm" onClick={handleSubmit}>Add member</Button></>}
    >
      <div className="space-y-4">
        <Input label="First Name" placeholder="Jane" value={form.firstName} onChange={(e) => setForm((f) => ({ ...f, firstName: e.currentTarget.value }))} />
        <Input label="Last Name" placeholder="Doe" value={form.lastName} onChange={(e) => setForm((f) => ({ ...f, lastName: e.currentTarget.value }))} />
        <Input label="Email" type="email" placeholder="jane@example.com" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.currentTarget.value }))} />
      </div>
    </Modal>
  )
}
