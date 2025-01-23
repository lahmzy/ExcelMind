"use client";

import React, { useEffect, useState } from "react";
import {
	Form,
	FormDescription,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "../ui/form";
import { CustomInput } from "../CustomInput";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import useAdminAuthStore from "@/store/admin-auth-store";
import { Button } from "../ui/button";
import { ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

const FormSchema = z
	.object({
		password: z
			.string()
			.min(8, "Password must be at least 8 characters long")
			.regex(
				/^(?=.*[0-9])(?=.*[!@#$%^&*])/,
				"Password must contain one number and one special character"
			),
		confirmPassword: z.string(),
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: "Passwords don't match",
		path: ["confirmPassword"],
	});

type FormType = z.infer<typeof FormSchema>;

const PasswordForm = () => {
	const {
		addUser,
		data: { step },
		updateStep,
	} = useAdminAuthStore();
	const [isPasswordValid, setIsPasswordValid] = useState(false);

	const form = useForm<FormType>({
		defaultValues: {
			password: "",
			confirmPassword: "",
		},
		resolver: zodResolver(FormSchema),
	});

	const passwordField = form.watch("password");

	useEffect(() => {
		if (passwordField) {
			const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*])/;
			const isValid = regex.test(passwordField);
			setIsPasswordValid(isValid);
			console.log("Password valid:", isValid);
		}
	}, [passwordField]);

	function onSubmit(val: FormType) {
		addUser(val);
		updateStep(step + 1);
	}

	console.log(form.formState.errors);

	return (
		<Form {...form}>
			<form onSubmit={form.handleSubmit(onSubmit)}>
				<div className="space-y-4 mb-6">
					<FormField
						control={form.control}
						name="password"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">
									Password
								</FormLabel>
								<CustomInput {...field} type="password" placeholder="*******" />
								<FormDescription className="flex gap-3 bg-grey-100 rounded-[5px] px-4 py-2">
									<span>
										<ThumbsUp
											className={cn(
												"size-[14px] lg:size-4 text-accent-orange-200",
												isPasswordValid && "text-green-800"
											)}
										/>
									</span>
									<span className="text-sm leading-[15.2px] lg:text-sm font-medium lg:leading-[18.9px] text-grey-500">
										Passwords should be at least 8 characters, one number and a
										special character
									</span>
								</FormDescription>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="confirmPassword"
						render={({ field }) => (
							<FormItem>
								<FormLabel className="mb-2 font-medium text-xs lg:text-base text-grey-500">
									Confirm Password
								</FormLabel>
								<CustomInput {...field} type="password" placeholder="*******" />
								<FormMessage />
							</FormItem>
						)}
					/>
				</div>
				<div className="">
					<Button className="bg-[#094989] h-auto text-white w-full py-[14px] text-sm lg:text-base font-medium">
						Password set, move on
					</Button>
				</div>
			</form>
		</Form>
	);
};

export default PasswordForm;
