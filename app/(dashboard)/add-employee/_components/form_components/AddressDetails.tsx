"use client"

import { addressSchema } from "@/schema/AddEmployee"
import { formFieldDetails } from "@/types/FormFields"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import FormInputItem from "./FormInputItem"
import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { toast } from "sonner"
import { useMutation } from "@tanstack/react-query"
import { AddAddress, updateAddress } from "@/actions/employees/AddAddress"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Edit } from "lucide-react"
import { ShiftChangeForm } from "@/app/(dashboard)/employee/[id]/_components/ShiftChangeForm"
import { Shift } from "@prisma/client"

export const formFields: formFieldDetails[] = [
    {
        name: "house_number",
        label: "House Number",
    },
    {
        name: "street_name",
        label: "Street Name",
    },
    {
        name: "landmark",
        label: "Landmark",
    },
    {
        name: "district",
        label: "District",
    },
    {
        name: "state",
        label: "State",
    },
    {
        name: "country",
        label: "Country",
    },
    {
        name: "pincode",
        label: "Pincode",
    },
    {
        name: "emergency_phone",
        label: "Emergency Phone Number",
        description: "Enter the phone number to call in case of an emergency"
    },

]

// eslint-disable-next-line
const AddressDetails = ({ formState, updateFormState, shifts = [], isProfileView = false }: { formState: any, updateFormState: any, shifts: Shift[], isProfileView?: boolean }) => {

    const [allDisabled, setAllDisabled] = useState(isProfileView)
    const [allShifts, setAllShifts] = useState<Shift[]>([])
    const [shiftUpdated, setShiftUpdated] = useState<boolean>(false)
    const router = useRouter();

    useEffect(() => {
        const filteredShifts = shifts.filter((shift) => {
            return shift.branch_id === formState["basic"].branch_id
        })
        setAllShifts(filteredShifts)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const form = useForm<z.infer<typeof addressSchema>>({
        resolver: zodResolver(addressSchema),
        defaultValues: {
            house_number: formState["address"]?.house_number || "",
            street_name: formState["address"]?.street_name || "",
            landmark: formState["address"]?.landmark || "",
            district: formState["address"]?.district || "",
            state: formState["address"]?.state || "",
            country: formState["address"]?.country || "India",
            pincode: formState["address"]?.pincode || "",
            emergency_phone: formState["address"]?.emergency_phone || ""
        }
    })

    const onSubmit = (values: z.infer<typeof addressSchema>) => {
        if (formState?.["address"]?.id) {
            toast.loading("Saving...", { id: "add-details-u" });
            updateMutation.mutate({
                form: values,
                id: formState["address"].id
            })
        }
        else {
            if (shiftUpdated) {
                toast.loading("Saving...", { id: "add-details" });
                saveMutation.mutate({
                    form: values,
                    user_id: formState["basic"].id
                })
                if (!isProfileView) {
                    router.push("/employees")
                }
            }
            else {
                toast.error("Please update shift details")
            }
        }
    }

    const updateMutation = useMutation({
        mutationFn: (data: {
            form: z.infer<typeof addressSchema>,
            id: string
        }) => updateAddress(data.form, data.id),

        onSuccess: (response) => {
            toast.success("Progress Saved", { id: "add-details-u" })
            updateFormState("address", response)
        },
        onError: () => {
            toast.error("Something went wrong ", { id: "add-details-u" })
        }
    })

    const saveMutation = useMutation({
        mutationFn: (data: {
            form: z.infer<typeof addressSchema>,
            user_id: string
        }) => AddAddress(data.form, data.user_id),
        onSuccess: (response) => {
            toast.success("Progress Saved", { id: "add-details" })
            updateFormState("address", response)

        },
        onError: () => {
            toast.error("Something went wrong", { id: "add-details" })
        }
    })

    return (
        <div className='border rounded-lg flex flex-1 py-4 px-5 flex-col'>
            {
                !isProfileView &&
                <>
                    <h2 className="font-bold text-2xl">Shift</h2>
                    <ShiftChangeForm shifts={allShifts} userId={formState["basic"].id} createMode={true} shiftAssingedCallback={() => { setShiftUpdated(true) }} />
                </>
            }
            <h2 className="font-bold text-2xl mt-4">Address</h2>
            <Form {...form}>
                <form className="space-y-8" onSubmit={form.handleSubmit(onSubmit)}>
                    <div className='grid grid-cols-2 lg:grid-cols-4 max-w-[800px] gap-4'>
                        {isProfileView &&
                            <div className='col-span-full flex justify-end'>
                                <Button variant={"ghost"} type='button' onClick={() => { setAllDisabled(false) }}><Edit className='text-primary' />Edit</Button>
                            </div>
                        }
                        {
                            formFields.map(({ render, ...params }, index) => (
                                <FormInputItem
                                    form={form}
                                    disabled={allDisabled}
                                    key={index}
                                    {...params}
                                >
                                    {
                                        render ? render : ""
                                    }
                                </FormInputItem>
                            ))}
                    </div>
                    <div className='flex flex-1 justify-end'>
                        <Button type="submit" disabled={saveMutation.isPending || updateMutation.isPending || allDisabled}>{isProfileView ? "Update" : "Create Employee"}</Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default AddressDetails