import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@radix-ui/react-label";
import { Input } from "../ui/input";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { data, useNavigate } from "react-router";
import { useAuthStore } from "@/stores/useAuthStore";

const signInSchema = z.object({
    username: z.string().min(3, "Tên đăng nhập phải có 3 kí tự"),
    password: z.string().min(8, "Mật khẩu phải có ít nhất 8 kí tự"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

export function SigninForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    const { signIn } = useAuthStore();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<SignInFormValues>({ resolver: zodResolver(signInSchema) });

    const onSubmit = async (data: SignInFormValues) => {
        // Call backend for SignIn
        const { username, password } = data;

        await signIn(username, password);
        navigate("/");
    };

    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card className="overflow-hidden p-0 border-border">
                <CardContent className="grid p-0 md:grid-cols-2">
                    <form
                        className="p-6 md:p-8"
                        onSubmit={handleSubmit(onSubmit)}
                    >
                        <div className="flex flex-col gap-6">
                            {/* Header */}
                            <div className="flex flex-col items-center text-center gap-2">
                                <a
                                    href="/"
                                    className="mx-auto block w-fit text-center"
                                >
                                    <img src="/logo.svg" alt="logo" />
                                </a>

                                <h1 className="text-2xl font-bold">
                                    Chào mừng quay lại
                                </h1>
                                <p className="text-muted-foreground text-balance">
                                    Đăng nhập vào tài khoản Mochi của bạn
                                </p>
                            </div>

                            {/* Username */}
                            <div className="flex flex-col gap-3">
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="username"
                                        className="block text-sm"
                                    >
                                        Tên đăng nhập
                                    </Label>
                                    <Input
                                        type="text"
                                        id="username"
                                        placeholder="Mochi"
                                        {...register("username")}
                                    />
                                    {/* Todo error message */}
                                    {errors.username && (
                                        <p className="text-destructive text-sm">
                                            {errors.username.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Password */}
                            <div className="flex flex-col gap-3">
                                <div className="space-y-2">
                                    <Label
                                        htmlFor="password"
                                        className="block text-sm"
                                    >
                                        Password
                                    </Label>
                                    <Input
                                        type="password"
                                        id="password"
                                        {...register("password")}
                                    />
                                    {/* Todo error message */}
                                    {errors.password && (
                                        <p className="text-destructive text-sm">
                                            {errors.password.message}
                                        </p>
                                    )}
                                </div>
                            </div>
                            {/* Nut dang nhập */}
                            <Button
                                type="submit"
                                className="w-full"
                                disabled={isSubmitting}
                            >
                                Dăng nhập
                            </Button>

                            <div className="text-center text-sm">
                                Bạn chưa có tài khoản?{" "}
                                <a
                                    href="/signin"
                                    className="underline underline-offset-4"
                                >
                                    Đăng kí
                                </a>
                            </div>
                        </div>
                    </form>
                    <div className="bg-muted relative hidden md:block">
                        <img
                            src="/placeholder.png"
                            alt="Image"
                            className="absolute top-1/2 -translate-y-1/2 object-cover"
                        />
                    </div>
                </CardContent>
            </Card>
            <div className="text-xs text-balance px-6 text-center *:[a]:hover:text-primary text-muted-foreground *:[a]:underline *:[a]:underline-offset-4">
                Bằng cách tiếp tục bạn đã đồng ý với{" "}
                <a href="#">Điều khoản dịch vụ</a> và{" "}
                <a href="#">Chính sách bảo mật</a> của chúng tôi.
            </div>
        </div>
    );
}
