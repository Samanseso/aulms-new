import BranchController from '@/actions/App/Http/Controllers/BranchController';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Branch } from '@/types';
import { Form } from '@inertiajs/react';
import { SetStateAction, useEffect, useState } from 'react';
import { Spinner } from './ui/spinner';

interface CreateBranchModalProps {
    setOpen: React.Dispatch<SetStateAction<boolean>>;
    branch?: Branch | undefined;
    editMode?: boolean;
}

export default function CreateBranchModal({ setOpen, branch = undefined, editMode = false }: CreateBranchModalProps) {
    const branchData: Branch | undefined = editMode
        ? {
              branch_id: branch?.branch_id || 0,
              name: branch?.name || '',
              address: branch?.address || '',
              contact: branch?.contact || '',
          }
        : undefined;

    const [name, setName] = useState<string>(branchData?.name || '');
    const [address, setAddress] = useState<string>(branchData?.address || '');
    const [contact, setContact] = useState<string>(branchData?.contact || '');

    useEffect(() => {
        if (editMode && branchData) {
            setName(branchData.name);
            setAddress(branchData.address || '');
            setContact(branchData.contact || '');
        }
    }, [editMode, branchData]);

    const routeDef = editMode ? BranchController.update(branchData?.branch_id || 0) : BranchController.store();

    return (
        <Dialog open={true} onOpenChange={setOpen}>
            <DialogContent className="bg-white lg:max-w-xl">
                <DialogTitle>{editMode ? 'Edit Branch' : 'Create Branch'}</DialogTitle>
                <DialogDescription>
                    {editMode ? 'Update the details of the branch.' : 'Fill in the details to create a new branch.'}
                </DialogDescription>

                <Form action={routeDef.url} method={routeDef.method} onSuccess={() => setOpen(false)}>
                    {({ processing, errors }) => (
                        <>
                            <div className="mt-5 mb-10 flex flex-col gap-4">
                                {editMode && branchData && <input type="hidden" name="branch_id" value={branchData.branch_id} />}

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="name">
                                        Name <span className="text-red">*</span>
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="name"
                                            name="name"
                                            type="text"
                                            placeholder="e.g. Main Campus"
                                            defaultValue={branchData?.name || ''}
                                            onChange={(e) => setName(e.target.value)}
                                        />
                                        <InputError className="mt-2" message={errors.name} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="address">
                                        Address
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="address"
                                            name="address"
                                            type="text"
                                            placeholder="e.g. 123 Main St, City"
                                            defaultValue={branchData?.address || ''}
                                            onChange={(e) => setAddress(e.target.value)}
                                        />
                                        <InputError className="mt-2" message={errors.address} />
                                    </div>
                                </div>

                                <div className="flex">
                                    <Label className="mt-2.5 w-40 text-xs font-bold text-gray-500 uppercase" htmlFor="contact">
                                        Contact
                                    </Label>
                                    <div className="w-full">
                                        <Input
                                            id="contact"
                                            name="contact"
                                            type="text"
                                            placeholder="e.g. (02) 1234-5678"
                                            defaultValue={branchData?.contact || ''}
                                            onChange={(e) => setContact(e.target.value)}
                                        />
                                        <InputError className="mt-2" message={errors.contact} />
                                    </div>
                                </div>
                            </div>

                            <DialogFooter>
                                <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
                                    Cancel
                                </Button>
                                <Button disabled={processing} type="submit">
                                    {processing && <Spinner />}
                                    {editMode ? 'Update' : 'Create'}
                                </Button>
                            </DialogFooter>
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
