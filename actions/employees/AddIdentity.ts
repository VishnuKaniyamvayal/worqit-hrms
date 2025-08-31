"use server"

import { getPrismaClient } from "@/lib/prisma";
import { tenantId } from "@/lib/tenants";
import { authOptions } from "@/utils/authOptions";
import { UserType } from "@prisma/client";
import { getServerSession } from "next-auth";

export async function AddIdentity(formData: FormData, user_id: string) {

    const formObject = {
        pan_number: formData.get('pan_number'),
        aadhaar_number: formData.get('aadhaar_number'),
        pan_image: formData.get('pan_image'),
        aadhaar_image: formData.get('aadhaar_image'),
    };

    // manual validation
    if (!formObject.pan_number || !formObject.aadhaar_number || !formObject.pan_image || !formObject.aadhaar_image) {
        throw new Error("Invalid data")
    }

    const user = await getServerSession(authOptions);

    // role validation
    if (user?.user.role !== UserType.ADMIN && user?.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    if (!user) {
        throw new Error("Not authenticated")
    }

    // Here you would handle file uploads
    // For example, upload to your storage service and get URLs
    // For now, using placeholder URLs
    const panImageUrl = "https://www.shutterstock.com/image-vector/blank-pan-card-vector-image-260nw-2329691987.jpg";
    const aadhaarImageUrl = "https://www.shutterstock.com/image-vector/blank-aadhaar-card-vector-image-600nw-2329694133.jpg";
    // TODO: Replace these URLs with actual file upload logic
    // const panImageUrl = await uploadFile(data.pan_image);
    // const aadhaarImageUrl = await uploadFile(data.aadhar_image);
    const client = getPrismaClient(user.user.tenantId as tenantId)
    
    const isAadhaarPresent = await client.identity.findFirst({
        where:{
            aadhaar_number:formObject.aadhaar_number as string
        }
    })
    if(isAadhaarPresent){
        return {error:"Aadhaar number already present"}
    }
    const isPanPresent = await client.identity.findFirst({
        where:{
            aadhaar_number:formObject.pan_number as string
        }
    })
    if(isPanPresent){
        return {error:"PAN number already present"}
    }

    const response = await client.identity.create({
        data: {
            pan_number: formObject.pan_number as string,
            pan_image: panImageUrl,
            aadhaar_image: aadhaarImageUrl,
            aadhaar_number: formObject.aadhaar_number as string
        }
    })

    if (!response) {
        throw new Error("Something went wrong")
    }
    // update the user
    const updated_user = await client.user.update({
        where: {
            id: user_id
        },
        data: {
            identity_id: response.id
        }
    })

    if (!updated_user) {
        throw new Error("Something went wrong")
    }

    return response
}

export async function updateIdentity(formData: FormData, id: string) {

    const formObject = {
        pan_number: formData.get('pan_number'),
        aadhaar_number: formData.get('aadhaar_number'),
        pan_image: formData.get('pan_image'),
        aadhaar_image: formData.get('aadhaar_image'),
    };

    // manual validation
    if (id || !formObject.pan_number || !formObject.aadhaar_number || !formObject.pan_image || !formObject.aadhaar_image) {
        throw new Error("Invalid data")
    }

    const user = await getServerSession(authOptions);

    // role validation
    if (user?.user.role !== UserType.ADMIN && user?.user.role !== UserType.MANAGER) {
        throw new Error("Not authorized");
    }

    if (!user) {
        throw new Error("Not authenticated")
    }

    // Here you would handle file uploads
    // For example, upload to your storage service and get URLs
    // For now, using placeholder URLs
    const panImageUrl = "https://www.shutterstock.com/image-vector/blank-pan-card-vector-image-260nw-2329691987.jpg";
    const aadhaarImageUrl = "https://www.shutterstock.com/image-vector/blank-aadhaar-card-vector-image-600nw-2329694133.jpg";
    // TODO: Replace these URLs with actual file upload logic
    // const panImageUrl = await uploadFile(data.pan_image);
    // const aadhaarImageUrl = await uploadFile(data.aadhar_image);

    const client = getPrismaClient(user.user.tenantId as tenantId)
    
    const isAadhaarPresent = await client.identity.findFirst({
        where:{
            aadhaar_number:formObject.aadhaar_number as string,
            NOT: {
            users:{
                id:id
            },
            },
        }
    })
    if(isAadhaarPresent){
        return {error:"Aadhaar number already present"}
    }
    const isPanPresent = await client.identity.findFirst({
        where:{
            aadhaar_number:formObject.pan_number as string
        }
    })
    if(isPanPresent){
       return {error:"PAN number already present"}
    }

    const response = await client.identity.update({
        where: {
            id: id
        },
        data: {
            pan_number: formObject.pan_number as string,
            pan_image: panImageUrl,
            aadhaar_image: aadhaarImageUrl,
            aadhaar_number: formObject.aadhaar_number as string
        }
    })
    if (!response) {
        return {error:"Error updating Details"}
    }

    return response
}