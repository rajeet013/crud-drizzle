import React from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Checkbox } from './ui/checkbox'
import { Label } from './ui/label'
import { createUser } from '@/actions'

const userForm = () => {
  return (
    <Card>
        <CardHeader>
            <CardTitle>
                Add New User
            </CardTitle>
            <CardContent>
                <form action={createUser} className='space-y-4'>
                    <div className='space-y-2'>
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" name="name" type="text" required />
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" required />
                    </div>
                    <div className='flex gap-2'>
                        <Button type="submit" className="flex gap-2">
                            Create
                        </Button>
                    </div>
                </form>
            </CardContent>
        </CardHeader>
    </Card>
  )
}

export default userForm