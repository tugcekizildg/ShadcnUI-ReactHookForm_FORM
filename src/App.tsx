import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from './components/ui/form';
import { Input } from './components/ui/input';
import { Button } from './components/ui/button';
import { RadioGroup, RadioGroupItem } from './components/ui/radio-group';
import { Textarea } from './components/ui/textarea';
import { Checkbox } from './components/ui/checkbox';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z
    .string()
    .min(1, 'Invalid email address')
    .email('Must be a valid email'),
  topic: z.enum(['frontend', 'backend']),
  message: z.string().min(1, 'Message must be at least 10 characters long'),
  terms: z.boolean().refine((value) => value === true, {
    message: 'You must accept the terms and conditions',
  }),
});
function App() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      topic: 'frontend',
      message: '',
      terms: false,
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    console.log('Form data:', data);
    toast.success('Form submitted successfully!');
  };
  return (
    <div>
      <Toaster />
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='space-y-4 p-10 rounded-xl w-md md:w-3xl mx-auto shadow-xl'>
          <h1 className='text-3xl font-bold mb-8'>Ask Your Question</h1>
          <div className='grid md:grid-cols-2 gap-x-4 gap-y-6'>
            <FormField
              control={form.control}
              name='firstName'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='lastName'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem className='col-[1/-1]'>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='topic'
              render={({ field }) => (
                <FormItem className='col-[1/-1]'>
                  <FormLabel className='mb-2'>
                    What would you like to talk about?
                  </FormLabel>
                  <FormControl className='flex'>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}>
                      <FormItem className='flex items-center gap-3 basis-1/2'>
                        <FormControl>
                          <RadioGroupItem value='frontend' id='frontend' />
                        </FormControl>
                        <FormLabel>Frontend</FormLabel>
                      </FormItem>
                      <FormItem className='flex items-center gap-3'>
                        <FormControl>
                          <RadioGroupItem value='backend' id='backend' />
                        </FormControl>
                        <FormLabel>Backend</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='message'
              render={({ field }) => (
                <FormItem className='col-[1/-1]'>
                  <FormLabel>Message</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='terms'
              render={({ field }) => (
                <FormItem className='col-[1/-1]'>
                  <div className='flex items-center gap-3'>
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel className='text-sm'>
                      I accept the terms and conditions
                    </FormLabel>
                  </div>
                  <FormMessage className='text-xs' />
                </FormItem>
              )}
            />
          </div>
          <Button className='w-full cursor-pointer mt-4 h-12 text-xl'>
            Submit
          </Button>
        </form>
      </Form>
    </div>
  );
}

export default App;
