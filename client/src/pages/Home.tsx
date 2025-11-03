import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, Target, Users, TrendingUp, Star, CheckCircle2, ArrowRight } from "lucide-react";
import { APP_LOGO, APP_TITLE } from "@/const";
import MultiStepForm from "@/components/MultiStepForm";
import { useState } from "react";

export default function Home() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-10 w-10" />}
            <span className="font-bold text-xl">{APP_TITLE}</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#beneficios" className="text-sm font-medium hover:text-primary transition-colors">
              Benefícios
            </a>
            <a href="#depoimentos" className="text-sm font-medium hover:text-primary transition-colors">
              Depoimentos
            </a>
            <a href="#sobre" className="text-sm font-medium hover:text-primary transition-colors">
              Sobre
            </a>
            <Button onClick={() => setShowForm(true)}>Cadastre-se</Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 via-background to-background">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block">
                  <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                    🚀 Sua carreira começa aqui
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                  Transforme seu futuro com o{" "}
                  <span className="text-primary">Jovem Aprendiz</span>
                </h1>
                <p className="text-xl text-muted-foreground">
                  Conectamos jovens talentos com as melhores oportunidades do mercado. Cadastre-se agora e dê o
                  primeiro passo rumo ao sucesso profissional!
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="text-lg" onClick={() => setShowForm(true)}>
                    Começar Agora
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="text-lg">
                    Ver Vagas
                  </Button>
                </div>
                <div className="flex items-center gap-8 pt-4">
                  <div>
                    <div className="text-3xl font-bold text-primary">500+</div>
                    <div className="text-sm text-muted-foreground">Jovens Contratados</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">100+</div>
                    <div className="text-sm text-muted-foreground">Empresas Parceiras</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">95%</div>
                    <div className="text-sm text-muted-foreground">Taxa de Satisfação</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Jovens trabalhando"
                  className="relative rounded-2xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Benefícios Section */}
        <section id="beneficios" className="py-20 bg-muted/50">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Por que escolher o <span className="text-primary">Jovem Aprendiz OSCEIA</span>?
              </h2>
              <p className="text-lg text-muted-foreground">
                Oferecemos muito mais que uma vaga. Oferecemos uma experiência completa de desenvolvimento
                profissional.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Rocket,
                  title: "Início Rápido",
                  description: "Cadastro simples e rápido. Em minutos você já está no nosso banco de talentos.",
                },
                {
                  icon: Target,
                  title: "Vagas Personalizadas",
                  description: "Matching inteligente que conecta seu perfil com as vagas ideais para você.",
                },
                {
                  icon: Users,
                  title: "Suporte Contínuo",
                  description: "Acompanhamento durante todo o processo, desde o cadastro até a contratação.",
                },
                {
                  icon: TrendingUp,
                  title: "Crescimento Real",
                  description: "Empresas comprometidas com seu desenvolvimento e crescimento profissional.",
                },
              ].map((benefit, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-colors">
                  <CardContent className="pt-6">
                    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Depoimentos Section */}
        <section id="depoimentos" className="py-20">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                O que nossos <span className="text-primary">jovens</span> dizem
              </h2>
              <p className="text-lg text-muted-foreground">
                Histórias reais de jovens que transformaram suas vidas através do programa.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  name: "Maria Silva",
                  role: "Jovem Aprendiz - Marketing",
                  content:
                    "O processo foi super rápido! Em menos de um mês já estava trabalhando na empresa dos meus sonhos.",
                  image: "https://i.pravatar.cc/150?img=1",
                },
                {
                  name: "João Santos",
                  role: "Jovem Aprendiz - TI",
                  content:
                    "A OSCEIA me ajudou a encontrar uma vaga que combina perfeitamente com meu perfil. Estou muito feliz!",
                  image: "https://i.pravatar.cc/150?img=2",
                },
                {
                  name: "Ana Costa",
                  role: "Jovem Aprendiz - Administrativo",
                  content:
                    "Além da vaga, recebi todo o suporte necessário para me desenvolver profissionalmente. Recomendo!",
                  image: "https://i.pravatar.cc/150?img=3",
                },
              ].map((testimonial, index) => (
                <Card key={index} className="border-2">
                  <CardContent className="pt-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6">{testimonial.content}</p>
                    <div className="flex items-center gap-3">
                      <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                      <div>
                        <div className="font-semibold">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para começar sua jornada?</h2>
            <p className="text-xl mb-8 opacity-90">
              Cadastre-se agora e tenha acesso às melhores oportunidades do mercado!
            </p>
            <Button size="lg" variant="secondary" className="text-lg" onClick={() => setShowForm(true)}>
              Cadastrar Agora
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>

        {/* Sobre Section */}
        <section id="sobre" className="py-20">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Sobre a <span className="text-primary">OSCEIA</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Somos uma organização comprometida com o desenvolvimento de jovens talentos. Há mais de 10 anos,
                  conectamos jovens com as melhores oportunidades do mercado de trabalho.
                </p>
                <div className="space-y-4">
                  {[
                    "Mais de 500 jovens capacitados e empregados",
                    "Parceria com as principais empresas da região",
                    "Acompanhamento personalizado durante todo o processo",
                    "Programas de capacitação e desenvolvimento contínuo",
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
                  alt="Equipe OSCEIA"
                  className="rounded-2xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-12 bg-muted/50">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                {APP_LOGO && <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8" />}
                <span className="font-bold">{APP_TITLE}</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Transformando vidas através da educação e do trabalho.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#beneficios" className="hover:text-primary transition-colors">
                    Benefícios
                  </a>
                </li>
                <li>
                  <a href="#depoimentos" className="hover:text-primary transition-colors">
                    Depoimentos
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="hover:text-primary transition-colors">
                    Sobre Nós
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Programas</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Jovem Aprendiz
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Planeje Estágio
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>contato@osceia.org.br</li>
                <li>(62) 3000-0000</li>
                <li>Goiânia - GO</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 OSCEIA. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Modal do Formulário */}
      {showForm && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10"
              onClick={() => setShowForm(false)}
            >
              ✕
            </Button>
            <MultiStepForm />
          </div>
        </div>
      )}
    </div>
  );
}
