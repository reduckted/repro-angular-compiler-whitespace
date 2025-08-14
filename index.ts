import {
    AbsoluteSourceSpan,
    ASTWithSource,
    LiteralMap,
    ParsedTemplate,
    parseTemplate,
    TmplAstTemplate,
} from '@angular/compiler';

highlightInputValue(
    '<ng-container *ngTemplateOutlet="selector; context: { name: \'test-\' + item.id, value: 42 }"/>'
);

highlightInputValue(
    '<ng-container *ngTemplateOutlet=" selector; context: { name: \'test-\' + item.id, value: 42 }"/>'
);

highlightInputValue(
    '<ng-container *ngTemplateOutlet="  selector; context: { name: \'test-\' + item.id, value: 42 }"/>'
);

function highlightInputValue(template: string): void {
    let result = parseTemplate(template, '');
    let span = getAttributeValueSpan(result);
    console.log(template);
    console.log(
        '_'.repeat(span.start) +
            '^'.repeat(span.end - span.start) +
            '_'.repeat(Math.max(0, template.length - span.end)) +
            ' : ' +
            span.start +
            '-' +
            span.end
    );
    console.log();
}

function getAttributeValueSpan(result: ParsedTemplate): AbsoluteSourceSpan {
    if (
        Array.isArray(result.nodes) &&
        result.nodes[0] instanceof TmplAstTemplate
    ) {
        for (let attr of result.nodes[0].templateAttrs) {
            if (
                attr.value instanceof ASTWithSource &&
                attr.value.ast instanceof LiteralMap
            ) {
                return attr.value.ast.sourceSpan;
            }
        }
    }

    throw new Error('Could not find attribute value.');
}
