import { NextResponse } from 'next/server';
import { auth } from '@/app/lib/auth';
import prisma from '@/app/lib/prisma';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    const userId = session?.user?.id || 'dev-user';
    const { id } = await params;

    const project = await prisma.project.findFirst({
      where: { id, userId },
      include: {
        diagrams: {
          include: {
            versions: {
              orderBy: { version: 'desc' },
              take: 10, // return last 10 historical snapshots
            },
            comments: {
              include: {
                user: {
                  select: { id: true, name: true, image: true },
                },
              },
            },
          },
        },
      },
    });

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json(project);
  } catch (error: unknown) {
    console.error('Failed to fetch project:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    const userId = session?.user?.id || 'dev-user';
    const { id } = await params;
    const body = await req.json();
    const { name, description, nodes, edges } = body;

    // Verify ownership
    const project = await prisma.project.findFirst({
      where: { id, userId },
    });

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    // Update project metadata
    const updatedProject = await prisma.project.update({
      where: { id },
      data: {
        name: name !== undefined ? name : project.name,
        description: description !== undefined ? description : project.description,
      },
    });

    // Update diagram and create version snapshot if nodes/edges are provided
    if (nodes !== undefined || edges !== undefined) {
      const diagram = await prisma.diagram.findFirst({
        where: { projectId: id },
      });

      if (diagram) {
        const nextVersion = diagram.version + 1;
        
        // Update main diagram state
        const updatedDiagram = await prisma.diagram.update({
          where: { id: diagram.id },
          data: {
            nodes: nodes !== undefined ? nodes : diagram.nodes as any,
            edges: edges !== undefined ? edges : diagram.edges as any,
            version: nextVersion,
          },
        });

        // Save a historical version snapshot
        await prisma.diagramVersion.create({
          data: {
            diagramId: diagram.id,
            nodes: nodes !== undefined ? nodes : diagram.nodes as any,
            edges: edges !== undefined ? edges : diagram.edges as any,
            version: nextVersion,
          },
        });
      }
    }

    // Create audit log
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'PROJECT_UPDATE',
        details: `Updated project "${project.name}" (ID: ${id})`,
      },
    });

    // Fetch and return the fully updated project structure
    const result = await prisma.project.findFirst({
      where: { id },
      include: {
        diagrams: true,
      },
    });

    return NextResponse.json(result);
  } catch (error: unknown) {
    console.error('Failed to update project:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth();
    const userId = session?.user?.id || 'dev-user';
    const { id } = await params;

    const project = await prisma.project.findFirst({
      where: { id, userId },
    });

    if (!project) {
      return NextResponse.json({ error: 'Project not found' }, { status: 404 });
    }

    await prisma.project.delete({
      where: { id },
    });

    // Create audit log
    await prisma.auditLog.create({
      data: {
        userId,
        action: 'PROJECT_DELETE',
        details: `Deleted project "${project.name}" (ID: ${id})`,
      },
    });

    return NextResponse.json({ success: true, message: 'Project deleted successfully' });
  } catch (error: unknown) {
    console.error('Failed to delete project:', error);
    const errorMessage = error instanceof Error ? error.message : 'Internal Server Error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
