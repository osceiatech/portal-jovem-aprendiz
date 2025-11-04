import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Check, User, MapPin, GraduationCap, Briefcase, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

// Schema de validação para cada etapa
const step1Schema = z.object({
  nome: z.string().min(3, "Nome deve ter pelo menos 3 caracteres").max(100, "Nome muito longo"),
  email: z.string().email("Email inválido"),
  telefone: z.string().regex(/^\(?\d{2}\)?\s?\d{4,5}-?\d{4}$/, "Telefone inválido. Use o formato: (62) 98555-0258"),
});

const step2Schema = z.object({
  dataNascimento: z.string().min(1, "Data de nascimento é obrigatória"),
  cep: z.string().regex(/^\d{5}-?\d{3}$/, "CEP inválido. Use o formato: 74000-000"),
  cidade: z.string().min(2, "Cidade é obrigatória"),
  estado: z.string().length(2, "Estado deve ter 2 letras (ex: GO)"),
});

const step3Schema = z.object({
  escolaridade: z.string().min(1, "Escolaridade é obrigatória"),
  curso: z.string().optional(),
  experiencia: z.string().optional(),
});

const step4Schema = z.object({
  areasInteresse: z.string().min(1, "Selecione pelo menos uma área"),
  disponibilidade: z.string().min(1, "Disponibilidade é obrigatória"),
});

type FormData = z.infer<typeof step1Schema> &
  z.infer<typeof step2Schema> &
  z.infer<typeof step3Schema> &
  z.infer<typeof step4Schema>;

const steps = [
  { id: 1, title: "Dados Pessoais", icon: User, description: "Vamos começar nos apresentando!" },
  { id: 2, title: "Endereço", icon: MapPin, description: "Onde você mora?" },
  { id: 3, title: "Escolaridade", icon: GraduationCap, description: "Conte sobre seus estudos" },
  { id: 4, title: "Interesses", icon: Briefcase, description: "O que você busca?" },
  { id: 5, title: "Confirmação", icon: CheckCircle2, description: "Revise suas informações" },
];

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<FormData>>({});

  const getCurrentSchema = () => {
    switch (currentStep) {
      case 1:
        return step1Schema;
      case 2:
        return step2Schema;
      case 3:
        return step3Schema;
      case 4:
        return step4Schema;
      default:
        return step1Schema;
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<any>({
    resolver: zodResolver(getCurrentSchema()),
    defaultValues: formData,
  });

  const progress = (currentStep / steps.length) * 100;

  const onSubmit = async (data: Partial<FormData>) => {
    const updatedData = { ...formData, ...data };
    setFormData(updatedData);

    // Enviar dados para o webhook N8N a cada etapa
    try {
      await fetch(import.meta.env.VITE_WEBHOOK_URL || "/api/webhook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: currentStep,
          data: updatedData,
          completed: currentStep === 4,
        }),
      });
    } catch (error) {
      console.error("Erro ao enviar dados:", error);
    }

    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
      reset(updatedData);
    } else {
      // Formulário completo
      toast.success("Cadastro realizado com sucesso!");
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      reset(formData);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <Card className="border-2">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              {steps[currentStep - 1] && (
                <>
                  {(() => {
                    const Icon = steps[currentStep - 1].icon;
                    return <Icon className="w-6 h-6 text-primary" />;
                  })()}
                  <div>
                    <CardTitle className="text-2xl">{steps[currentStep - 1].title}</CardTitle>
                    <CardDescription>{steps[currentStep - 1].description}</CardDescription>
                  </div>
                </>
              )}
            </div>
            <div className="text-sm font-medium text-muted-foreground">
              Etapa {currentStep} de {steps.length}
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentStep === 1 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="nome">Nome Completo *</Label>
                      <Input id="nome" {...register("nome")} placeholder="Seu nome completo" />
                      {errors.nome && <p className="text-sm text-destructive mt-1">{errors.nome?.message as string}</p>}
                    </div>
                    <div>
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" {...register("email")} placeholder="seu@email.com" />
                      {errors.email && <p className="text-sm text-destructive mt-1">{errors.email?.message as string}</p>}
                    </div>
                    <div>
                      <Label htmlFor="telefone">Telefone *</Label>
                      <Input id="telefone" {...register("telefone")} placeholder="(00) 00000-0000" />
                      {errors.telefone && <p className="text-sm text-destructive mt-1">{errors.telefone?.message as string}</p>}
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="dataNascimento">Data de Nascimento *</Label>
                      <Input id="dataNascimento" type="date" {...register("dataNascimento")} />
                      {errors.dataNascimento && (
                        <p className="text-sm text-destructive mt-1">{errors.dataNascimento?.message as string}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="cep">CEP *</Label>
                      <Input id="cep" {...register("cep")} placeholder="00000-000" />
                      {errors.cep && <p className="text-sm text-destructive mt-1">{errors.cep?.message as string}</p>}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="cidade">Cidade *</Label>
                        <Input id="cidade" {...register("cidade")} placeholder="Sua cidade" />
                        {errors.cidade && <p className="text-sm text-destructive mt-1">{errors.cidade?.message as string}</p>}
                      </div>
                      <div>
                        <Label htmlFor="estado">Estado *</Label>
                        <Input id="estado" {...register("estado")} placeholder="UF" maxLength={2} />
                        {errors.estado && <p className="text-sm text-destructive mt-1">{errors.estado?.message as string}</p>}
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="escolaridade">Escolaridade *</Label>
                      <select
                        id="escolaridade"
                        {...register("escolaridade")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">Selecione...</option>
                        <option value="fundamental">Ensino Fundamental</option>
                        <option value="medio">Ensino Médio</option>
                        <option value="superior">Ensino Superior</option>
                        <option value="tecnico">Curso Técnico</option>
                      </select>
                      {errors.escolaridade && (
                        <p className="text-sm text-destructive mt-1">{errors.escolaridade?.message as string}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="curso">Curso (se aplicável)</Label>
                      <Input id="curso" {...register("curso")} placeholder="Nome do curso" />
                    </div>
                    <div>
                      <Label htmlFor="experiencia">Experiência Profissional</Label>
                      <textarea
                        id="experiencia"
                        {...register("experiencia")}
                        placeholder="Conte um pouco sobre sua experiência..."
                        className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="areasInteresse">Áreas de Interesse *</Label>
                      <select
                        id="areasInteresse"
                        {...register("areasInteresse")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">Selecione...</option>
                        <option value="administrativo">Administrativo</option>
                        <option value="vendas">Vendas</option>
                        <option value="ti">Tecnologia da Informação</option>
                        <option value="marketing">Marketing</option>
                        <option value="financeiro">Financeiro</option>
                        <option value="rh">Recursos Humanos</option>
                        <option value="outros">Outros</option>
                      </select>
                      {errors.areasInteresse && (
                        <p className="text-sm text-destructive mt-1">{errors.areasInteresse?.message as string}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="disponibilidade">Disponibilidade *</Label>
                      <select
                        id="disponibilidade"
                        {...register("disponibilidade")}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="">Selecione...</option>
                        <option value="manha">Manhã</option>
                        <option value="tarde">Tarde</option>
                        <option value="integral">Integral</option>
                      </select>
                      {errors.disponibilidade && (
                        <p className="text-sm text-destructive mt-1">{errors.disponibilidade?.message as string}</p>
                      )}
                    </div>
                  </div>
                )}

                {currentStep === 5 && (
                  <div className="space-y-4">
                    <div className="bg-muted p-6 rounded-lg space-y-3">
                      <h3 className="font-semibold text-lg flex items-center gap-2">
                        <Check className="w-5 h-5 text-primary" />
                        Revise suas informações
                      </h3>
                      <div className="space-y-2 text-sm">
                        <p>
                          <strong>Nome:</strong> {formData.nome}
                        </p>
                        <p>
                          <strong>Email:</strong> {formData.email}
                        </p>
                        <p>
                          <strong>Telefone:</strong> {formData.telefone}
                        </p>
                        <p>
                          <strong>Cidade/Estado:</strong> {formData.cidade}/{formData.estado}
                        </p>
                        <p>
                          <strong>Escolaridade:</strong> {formData.escolaridade}
                        </p>
                        <p>
                          <strong>Área de Interesse:</strong> {formData.areasInteresse}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Ao confirmar, você concorda com nossos termos de uso e política de privacidade.
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-between pt-4">
              <Button type="button" variant="outline" onClick={goBack} disabled={currentStep === 1}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              <Button type="submit">
                {currentStep === 5 ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Confirmar Cadastro
                  </>
                ) : (
                  <>
                    Próximo
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
